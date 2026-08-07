<?php
/**
 * PayPal Webhooks Handler — modern replacement for IPN.
 * Verifies the PayPal-Transmission-Sig header before processing any event.
 * Register this URL in your PayPal app under Webhooks:
 *   https://adeptskil.com/paypal_webhook.php
 * Subscribe to: PAYMENT.CAPTURE.COMPLETED, PAYMENT.CAPTURE.DENIED,
 *               PAYMENT.CAPTURE.REFUNDED, CHECKOUT.ORDER.APPROVED
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db_config.php';

define('WEBHOOK_LOG', __DIR__ . '/logs/paypal_webhook.log');

function wlog(string $msg): void {
    $line = '[' . date('Y-m-d H:i:s') . '] ' . $msg . "\n";
    @file_put_contents(WEBHOOK_LOG, $line, FILE_APPEND | LOCK_EX);
}

// Respond 200 immediately so PayPal doesn't retry while we process
http_response_code(200);

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    wlog('Rejected non-POST request');
    exit;
}

$rawBody = file_get_contents('php://input');
wlog('Webhook received, body size: ' . strlen($rawBody) . ' bytes');

// ── Signature verification ────────────────────────────────────────────────
function verifyPayPalWebhook(string $rawBody): bool {
    if (empty(PAYPAL_CLIENT_ID) || empty(PAYPAL_SECRET)) {
        wlog('WARNING: PayPal credentials not configured — skipping verification');
        return false;
    }
    if (!defined('PAYPAL_WEBHOOK_ID') || empty(PAYPAL_WEBHOOK_ID)) {
        wlog('WARNING: PAYPAL_WEBHOOK_ID not configured — skipping verification');
        return false;
    }

    $headers = [
        'auth_algo'       => $_SERVER['HTTP_PAYPAL_AUTH_ALGO']         ?? '',
        'cert_url'        => $_SERVER['HTTP_PAYPAL_CERT_URL']           ?? '',
        'transmission_id' => $_SERVER['HTTP_PAYPAL_TRANSMISSION_ID']    ?? '',
        'transmission_sig'=> $_SERVER['HTTP_PAYPAL_TRANSMISSION_SIG']   ?? '',
        'transmission_time'=> $_SERVER['HTTP_PAYPAL_TRANSMISSION_TIME'] ?? '',
    ];

    $base = PAYPAL_ENV === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';

    // Get access token
    $ch = curl_init($base . '/v1/oauth2/token');
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_USERPWD        => PAYPAL_CLIENT_ID . ':' . PAYPAL_SECRET,
        CURLOPT_POSTFIELDS     => 'grant_type=client_credentials',
        CURLOPT_HTTPHEADER     => ['Accept: application/json', 'Accept-Language: en_US'],
    ]);
    $tokenResp = curl_exec($ch);
    curl_close($ch);

    $tokenData   = json_decode($tokenResp, true);
    $accessToken = $tokenData['access_token'] ?? null;
    if (!$accessToken) {
        wlog('Could not obtain access token for webhook verification');
        return false;
    }

    $payload = json_encode([
        'transmission_id'   => $headers['transmission_id'],
        'transmission_time' => $headers['transmission_time'],
        'cert_url'          => $headers['cert_url'],
        'auth_algo'         => $headers['auth_algo'],
        'transmission_sig'  => $headers['transmission_sig'],
        'webhook_id'        => PAYPAL_WEBHOOK_ID,
        'webhook_event'     => json_decode($rawBody, true),
    ]);

    $ch2 = curl_init($base . '/v1/notifications/verify-webhook-signature');
    curl_setopt_array($ch2, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => $payload,
        CURLOPT_HTTPHEADER     => [
            'Content-Type: application/json',
            'Authorization: Bearer ' . $accessToken,
        ],
    ]);
    $verifyResp = curl_exec($ch2);
    curl_close($ch2);

    $result = json_decode($verifyResp, true);
    $status = $result['verification_status'] ?? '';
    wlog('Webhook verification status: ' . $status);
    return $status === 'SUCCESS';
}

if (!verifyPayPalWebhook($rawBody)) {
    wlog('Webhook verification FAILED — aborting processing');
    exit;
}

// ── Event dispatch ────────────────────────────────────────────────────────
$event = json_decode($rawBody, true);
$eventType = $event['event_type'] ?? '';
wlog('Processing event: ' . $eventType);

switch ($eventType) {
    case 'PAYMENT.CAPTURE.COMPLETED':
        handleCaptureCompleted($event);
        break;
    case 'PAYMENT.CAPTURE.DENIED':
        handleCaptureDenied($event);
        break;
    case 'PAYMENT.CAPTURE.REFUNDED':
        handleCaptureRefunded($event);
        break;
    case 'CHECKOUT.ORDER.APPROVED':
        wlog('Order approved (capture will follow): ' . ($event['resource']['id'] ?? ''));
        break;
    default:
        wlog('Unhandled event type: ' . $eventType);
}

// ── Event handlers ────────────────────────────────────────────────────────
function handleCaptureCompleted(array $event): void {
    $resource   = $event['resource'] ?? [];
    $captureId  = $resource['id'] ?? null;
    $invoice    = $resource['invoice_id']
                    ?? ($resource['custom_id'] ?? null);
    $amount     = $resource['amount']['value'] ?? null;
    $currency   = $resource['amount']['currency_code'] ?? 'USD';

    wlog("CaptureCompleted captureId=$captureId invoice=$invoice amount=$amount $currency");

    if (!$invoice && !$captureId) {
        wlog('No invoice or captureId — cannot match enrollment');
        return;
    }

    try {
        $db = getDB();

        // Idempotency: skip if already completed
        $check = $db->prepare("SELECT id, payment_status FROM enrollments WHERE invoice_id = ? LIMIT 1");
        $check->execute([$invoice]);
        $row = $check->fetch(PDO::FETCH_ASSOC);

        if (!$row) {
            // Try matching by capture id stored in payment_id
            $check2 = $db->prepare("SELECT id, invoice_id, payment_status, full_name, email, course, amount FROM enrollments WHERE payment_id = ? LIMIT 1");
            $check2->execute([$captureId]);
            $row = $check2->fetch(PDO::FETCH_ASSOC);
            if ($row) $invoice = $row['invoice_id'];
        }

        if (!$row) {
            wlog("Enrollment not found for invoice=$invoice captureId=$captureId");
            return;
        }

        if ($row['payment_status'] === 'completed') {
            wlog("Enrollment $invoice already completed — idempotent skip");
            return;
        }

        $up = $db->prepare("UPDATE enrollments SET payment_status='completed', payment_id=?, updated_at=CURRENT_TIMESTAMP WHERE invoice_id=?");
        $up->execute([$captureId, $invoice]);
        wlog("Enrollment $invoice marked completed");

        // Fetch full record for emails
        $stmt = $db->prepare("SELECT full_name, email, course, amount, invoice_id FROM enrollments WHERE invoice_id=? LIMIT 1");
        $stmt->execute([$invoice]);
        $en = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($en) {
            sendWebhookConfirmationEmails($en['full_name'], $en['email'], $en['course'], $en['amount'], $en['invoice_id']);
        }

    } catch (Exception $e) {
        wlog('DB error in handleCaptureCompleted: ' . $e->getMessage());
    }
}

function handleCaptureDenied(array $event): void {
    $resource  = $event['resource'] ?? [];
    $captureId = $resource['id'] ?? '';
    $invoice   = $resource['invoice_id'] ?? ($resource['custom_id'] ?? '');
    wlog("CaptureDenied captureId=$captureId invoice=$invoice");

    try {
        $db = getDB();
        $up = $db->prepare("UPDATE enrollments SET payment_status='failed', updated_at=CURRENT_TIMESTAMP WHERE invoice_id=?");
        $up->execute([$invoice]);
    } catch (Exception $e) {
        wlog('DB error in handleCaptureDenied: ' . $e->getMessage());
    }
}

function handleCaptureRefunded(array $event): void {
    $resource  = $event['resource'] ?? [];
    $captureId = $resource['id'] ?? '';
    $invoice   = $resource['invoice_id'] ?? ($resource['custom_id'] ?? '');
    wlog("CaptureRefunded captureId=$captureId invoice=$invoice");

    try {
        $db = getDB();
        $up = $db->prepare("UPDATE enrollments SET payment_status='refunded', updated_at=CURRENT_TIMESTAMP WHERE invoice_id=?");
        $up->execute([$invoice]);

        // Notify admin
        $subject = "REFUND RECEIVED - Invoice $invoice";
        $body    = "<p>A refund was received for Invoice: " . htmlspecialchars($invoice) . "</p>"
                 . "<p>Capture ID: " . htmlspecialchars($captureId) . "</p>";
        sendEmail(ADMIN_EMAIL, $subject, $body, ADMIN_EMAIL);
    } catch (Exception $e) {
        wlog('DB error in handleCaptureRefunded: ' . $e->getMessage());
    }
}

function sendWebhookConfirmationEmails(string $fullName, string $email, string $course, $amount, string $invoiceId): void {
    $date = date('F d, Y H:i A');

    $customerBody = <<<HTML
<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>
body{font-family:'Segoe UI',sans-serif;color:#333}
.wrap{max-width:600px;margin:20px auto;border:1px solid #ddd;border-radius:8px;overflow:hidden}
.hdr{background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;padding:28px 20px;text-align:center}
.hdr h1{margin:0;font-size:22px}
.body{padding:24px 20px;background:#fff}
.box{background:#f5f5f5;padding:14px;border-radius:6px;margin:14px 0}
.row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #eee}
.row:last-child{border-bottom:none}
.lbl{font-weight:600;color:#555}.val{color:#333}
.ftr{background:#f9f9f9;padding:12px;text-align:center;font-size:11px;color:#777}
</style></head><body>
<div class="wrap">
  <div class="hdr"><h1>✓ Enrollment Confirmed</h1></div>
  <div class="body">
    <p>Dear <strong>{$fullName}</strong>,</p>
    <p>Your payment has been received and your enrollment is now active.</p>
    <div class="box">
      <div class="row"><span class="lbl">Enrollment ID</span><span class="val"><strong>{$invoiceId}</strong></span></div>
      <div class="row"><span class="lbl">Course</span><span class="val">{$course}</span></div>
      <div class="row"><span class="lbl">Amount Paid</span><span class="val" style="color:#10b981;font-weight:600">\${$amount}</span></div>
      <div class="row"><span class="lbl">Date</span><span class="val">{$date}</span></div>
    </div>
    <p><strong>What's Next?</strong></p>
    <ul>
      <li>Your enrollment is now active.</li>
      <li>Our team will contact you within 24 hours with access details.</li>
      <li>For questions, email <a href="mailto:info@adeptskil.com">info@adeptskil.com</a></li>
    </ul>
    <p>Best regards,<br><strong>Adeptskil Team</strong></p>
  </div>
  <div class="ftr">&copy; 2024 Adeptskil. All rights reserved.</div>
</div>
</body></html>
HTML;

    sendEmail($email, "✓ Enrollment Confirmation - $course", $customerBody, ADMIN_EMAIL, ADMIN_EMAIL);

    $adminBody = "<p>Payment confirmed via PayPal Webhook.</p>"
               . "<p><strong>Invoice:</strong> " . htmlspecialchars($invoiceId) . "<br>"
               . "<strong>Student:</strong> " . htmlspecialchars($fullName) . " &lt;" . htmlspecialchars($email) . "&gt;<br>"
               . "<strong>Course:</strong> " . htmlspecialchars($course) . "<br>"
               . "<strong>Amount:</strong> \$" . htmlspecialchars($amount) . "</p>";

    sendEmail(ADMIN_EMAIL, "NEW ENROLLMENT (Webhook) - $course - $fullName", $adminBody, ADMIN_EMAIL, $email);
    wlog("Confirmation emails sent to $email");
}
