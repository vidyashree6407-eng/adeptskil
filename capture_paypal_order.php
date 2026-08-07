<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db_config.php';
header('Content-Type: application/json');

$input = json_decode(file_get_contents('php://input'), true);
$orderID = $input['orderID'] ?? null;
$invoice = $input['invoice'] ?? null; // optional: our enrollment invoice id

if (!$orderID) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing orderID']);
    exit;
}

if (empty(PAYPAL_CLIENT_ID) || empty(PAYPAL_SECRET)) {
    http_response_code(500);
    echo json_encode(['error' => 'PayPal credentials not configured on the server']);
    exit;
}

$base = PAYPAL_ENV === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';

// Get access token (reuse code)
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $base . '/v1/oauth2/token');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_USERPWD, PAYPAL_CLIENT_ID . ':' . PAYPAL_SECRET);
curl_setopt($ch, CURLOPT_POSTFIELDS, 'grant_type=client_credentials');
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Accept: application/json',
    'Accept-Language: en_US'
]);

$resp = curl_exec($ch);
if ($resp === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to request PayPal token']);
    exit;
}
$tokenData = json_decode($resp, true);
$accessToken = $tokenData['access_token'] ?? null;
if (!$accessToken) {
    http_response_code(500);
    echo json_encode(['error' => 'Unable to obtain PayPal access token', 'resp' => $tokenData]);
    exit;
}

$ch2 = curl_init($base . '/v2/checkout/orders/' . urlencode($orderID) . '/capture');
curl_setopt($ch2, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch2, CURLOPT_POST, true);
curl_setopt($ch2, CURLOPT_POSTFIELDS, '{}');
curl_setopt($ch2, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $accessToken
]);

$resp2 = curl_exec($ch2);
if ($resp2 === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to capture PayPal order']);
    exit;
}
$captureData = json_decode($resp2, true);

// When capture is completed, optionally finalize enrollment record
if (isset($captureData['status']) && ($captureData['status'] === 'COMPLETED' || $captureData['status'] === 'PAYER_ACTION_REQUIRED')) {
    // If an invoice was supplied, update enrollment record and notify
    if (!empty($invoice)) {
        try {
            $db = getDB();

            // Extract capture id if present
            $captureId = null;
            if (isset($captureData['purchase_units'][0]['payments']['captures'][0]['id'])) {
                $captureId = $captureData['purchase_units'][0]['payments']['captures'][0]['id'];
            }

            // Update enrollment to completed (idempotent)
            $update = $db->prepare("UPDATE enrollments SET payment_status = 'completed', payment_id = ?, payment_method = 'paypal' WHERE invoice_id = ?");
            $update->execute([$captureId ?? $orderID, $invoice]);

            // Fetch enrollment for notification
            $stmt = $db->prepare("SELECT full_name, email, course, amount, invoice_id FROM enrollments WHERE invoice_id = ? LIMIT 1");
            $stmt->execute([$invoice]);
            $en = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($en) {
                // Simple confirmation email to customer
                $customerSubject = "✓ Enrollment Confirmation - " . ($en['course'] ?? 'Course');
                $customerBody = "<p>Dear " . htmlspecialchars($en['full_name']) . ",</p>" .
                    "<p>Thank you for your payment. Your enrollment (Invoice: " . htmlspecialchars($en['invoice_id']) . ") is now confirmed.</p>" .
                    "<p>Course: " . htmlspecialchars($en['course']) . "<br>Amount: " . htmlspecialchars($en['amount']) . "</p>";

                sendEmail($en['email'], $customerSubject, $customerBody, ADMIN_EMAIL, ADMIN_EMAIL);

                // Admin notification
                $adminSubject = "NEW ENROLLMENT (PayPal) - " . ($en['course'] ?? 'Course') . " - " . ($en['full_name'] ?? '');
                $adminBody = "<p>Payment received for Invoice: " . htmlspecialchars($en['invoice_id']) . "</p>" .
                    "<p>Student: " . htmlspecialchars($en['full_name']) . " &lt;" . htmlspecialchars($en['email']) . "&gt;</p>";
                sendEmail(ADMIN_EMAIL, $adminSubject, $adminBody, ADMIN_EMAIL, $en['email']);
            }

        } catch (Exception $e) {
            error_log('Error finalizing PayPal capture: ' . $e->getMessage());
        }
    }

    echo json_encode(['status' => $captureData['status'], 'detail' => $captureData]);
    exit;
}

// Return full capture object for client-side handling
echo json_encode(['status' => $captureData['status'] ?? 'unknown', 'detail' => $captureData]);

?>