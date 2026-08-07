# PayPal Payment Integration — Setup & Deployment Guide

## Overview

Adeptskil uses **PayPal Smart Buttons** (REST Orders v2 API) for course payments.

```
Customer fills enrollment form
       │
       ▼
process_enrollment.php  →  stores record as payment_status='pending'
       │
       ▼
enrollment.html  →  loads PayPal SDK via get_enrollment_config.php
       │
       ▼
create_paypal_order.php  →  server creates PayPal order (secret never exposed)
       │
       ▼
PayPal Smart Buttons  →  customer approves in PayPal popup/redirect
       │
       ▼
capture_paypal_order.php  →  server captures order, marks enrollment 'completed', sends emails
       │
       ▼
paypal_webhook.php  →  authoritative backup; verifies PayPal signature and re-confirms
```

---

## 1. Create a PayPal App

1. Go to [developer.paypal.com](https://developer.paypal.com/dashboard/applications/sandbox).
2. Click **Create App** → give it a name (e.g. `Adeptskil`).
3. Select **Merchant** as the app type.
4. Under the app settings, copy:
   - **Client ID** → `PAYPAL_CLIENT_ID` in `config.php`
   - **Secret** → `PAYPAL_SECRET` in `config.php`
5. Repeat for **Live** environment when going to production.

---

## 2. Configure `config.php`

```php
define('PAYPAL_ENV',        'sandbox');                // 'sandbox' | 'live'
define('PAYPAL_CLIENT_ID',  'YOUR_CLIENT_ID_HERE');
define('PAYPAL_SECRET',     'YOUR_SECRET_HERE');
define('PAYPAL_WEBHOOK_ID', 'YOUR_WEBHOOK_ID_HERE');   // see section 3
```

> **Security:** Never commit real credentials to git. Use environment variables or a `.env` file excluded from version control.

---

## 3. Register PayPal Webhook

1. In the PayPal Developer Dashboard, open your app.
2. Under **Webhooks**, click **Add Webhook**.
3. Set the URL to:
   - Sandbox: `https://your-ngrok-url.ngrok.io/paypal_webhook.php`  
   - Live:    `https://adeptskil.com/paypal_webhook.php`
4. Subscribe to these events:
   - `PAYMENT.CAPTURE.COMPLETED`
   - `PAYMENT.CAPTURE.DENIED`
   - `PAYMENT.CAPTURE.REFUNDED`
   - `CHECKOUT.ORDER.APPROVED`
5. Save and copy the **Webhook ID** → set `PAYPAL_WEBHOOK_ID` in `config.php`.

---

## 4. Key Files

| File | Purpose |
|------|---------|
| `enrollment.html` | Customer enrollment form + PayPal Smart Buttons |
| `get_enrollment_config.php` | Returns `paypal_client_id` + currency to client |
| `create_paypal_order.php` | Creates PayPal order server-side (keeps secret safe) |
| `capture_paypal_order.php` | Captures order, marks enrollment completed, sends emails |
| `process_enrollment.php` | Stores enrollment as pending; defers email for PayPal |
| `paypal_webhook.php` | Webhook handler — verifies PayPal signature, idempotent DB updates |
| `ipn_handler.php` | Legacy IPN fallback (kept for compatibility) |
| `test-paypal-sandbox.php` | Automated sandbox integration test |
| `config.php` | All credentials and constants |
| `db_config.php` | SQLite DB setup (`enrollments.db`) |

---

## 5. Local Testing (Sandbox)

### Prerequisites
- PHP ≥ 7.4 with `curl`, `pdo_sqlite` extensions enabled
- A PayPal Sandbox Buyer account (auto-created in Developer Dashboard → Sandbox → Accounts)

### Steps

**Start local server:**
```bash
php -S localhost:8000
```

**Expose to internet (PayPal needs HTTPS to call your webhook):**
```bash
ngrok http 8000
```
> Use the `https://xxxx.ngrok.io` URL as your webhook URL in PayPal app settings.

**Run automated test:**
```bash
php test-paypal-sandbox.php
```
Expected output:
```
[PASS] Credentials found
[PASS] Access token obtained
[PASS] Order created
[PASS] SQLite DB connected
[PASS] Test enrollment inserted
[PASS] Capture endpoint reachable
[PASS] Webhook endpoint reachable
[PASS] Test enrollment removed from DB
```

**Manual end-to-end test:**
1. Open `http://localhost:8000/enrollment.html?course=Leadership+Training`
2. Fill the enrollment form and click **Continue to Payment**.
3. PayPal Smart Buttons appear — click **PayPal** button.
4. Log in with your Sandbox Buyer account and approve payment.
5. You'll be redirected to `thank-you.html`.
6. Confirm in admin dashboard / DB:
   ```sql
   SELECT invoice_id, full_name, payment_status, payment_id FROM enrollments ORDER BY created_at DESC LIMIT 5;
   ```
7. Check webhook log: `logs/paypal_webhook.log`

---

## 6. Going Live

1. Change `PAYPAL_ENV` to `'live'` in `config.php`.
2. Replace `PAYPAL_CLIENT_ID` and `PAYPAL_SECRET` with **Live** app credentials.
3. Update webhook URL to `https://adeptskil.com/paypal_webhook.php` and set new `PAYPAL_WEBHOOK_ID`.
4. Verify `ADMIN_EMAIL` is set to `info@adeptskil.com`.
5. Verify SMTP credentials are working (use `diagnostic-email.php`).
6. Run `test-paypal-sandbox.php` once more pointing at live (or do a small real purchase test).

---

## 7. Payment Flow — Enrollment Lifecycle

| State | When |
|-------|------|
| `pending` | `process_enrollment.php` called, payment not yet made |
| `completed` | `capture_paypal_order.php` confirms capture OR `paypal_webhook.php` receives `PAYMENT.CAPTURE.COMPLETED` |
| `failed` | `paypal_webhook.php` receives `PAYMENT.CAPTURE.DENIED` |
| `refunded` | `paypal_webhook.php` receives `PAYMENT.CAPTURE.REFUNDED` |

The webhook provides an **authoritative, idempotent backup**: if the client-side capture redirect fails (e.g. network drop), the webhook will still finalize the enrollment within seconds.

---

## 8. Troubleshooting

| Symptom | Check |
|---------|-------|
| Smart Buttons don't appear | Check browser console; verify `PAYPAL_CLIENT_ID` in `get_enrollment_config.php` response |
| `PayPal credentials not configured` | Set `PAYPAL_CLIENT_ID` and `PAYPAL_SECRET` in `config.php` |
| Webhook not firing | Confirm URL is HTTPS and reachable; check `logs/paypal_webhook.log` |
| `verification_status: FAILURE` | Verify `PAYPAL_WEBHOOK_ID` matches the registered webhook |
| Customer didn't receive email | Check `mail_log.txt` and `emails/` folder; run `diagnostic-email.php` |
| Enrollment stuck as `pending` | Run SQL: `UPDATE enrollments SET payment_status='completed' WHERE invoice_id='ENR-...'` after manual verification |
