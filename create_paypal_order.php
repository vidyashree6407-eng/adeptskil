<?php
require_once __DIR__ . '/config.php';
header('Content-Type: application/json');

$input = json_decode(file_get_contents('php://input'), true);
$amount = $input['amount'] ?? null;
$currency = $input['currency'] ?? 'USD';
$item_name = $input['item_name'] ?? 'Course Purchase';

if (!$amount) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing amount']);
    exit;
}

if (empty(PAYPAL_CLIENT_ID) || empty(PAYPAL_SECRET)) {
    http_response_code(500);
    echo json_encode(['error' => 'PayPal credentials not configured on the server']);
    exit;
}

$base = PAYPAL_ENV === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';

// Get access token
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

// Create order
$order = [
    'intent' => 'CAPTURE',
    'purchase_units' => [[
        'amount' => [
            'currency_code' => $currency,
            'value' => (string)$amount
        ],
        'description' => $item_name
    ]]
];

$ch2 = curl_init($base . '/v2/checkout/orders');
curl_setopt($ch2, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch2, CURLOPT_POST, true);
curl_setopt($ch2, CURLOPT_POSTFIELDS, json_encode($order));
curl_setopt($ch2, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $accessToken
]);

$resp2 = curl_exec($ch2);
if ($resp2 === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to create PayPal order']);
    exit;
}
$orderData = json_decode($resp2, true);
if (isset($orderData['id'])) {
    echo json_encode(['id' => $orderData['id']]);
    exit;
}

http_response_code(500);
echo json_encode(['error' => 'Unexpected response from PayPal', 'resp' => $orderData]);

?>