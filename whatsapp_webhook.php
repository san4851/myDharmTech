<?php

require_once __DIR__ . '/env_loader.php';

$env = loadEnv(__DIR__ . '/.env');
$verifyToken = $env['WHATSAPP_WEBHOOK_VERIFY_TOKEN'] ?? '';
$appSecret = $env['WHATSAPP_APP_SECRET'] ?? '';
$logFile = $env['WHATSAPP_WEBHOOK_LOG_FILE'] ?? '';

if ($verifyToken === '' || $appSecret === '' || $logFile === '' || $logFile[0] !== '/') {
    error_log('WhatsApp webhook: verify token, app secret, and absolute log file path must be configured.');
    http_response_code(500);
    exit('Webhook configuration error');
}

$logDirectory = realpath(dirname($logFile));
$documentRoot = !empty($_SERVER['DOCUMENT_ROOT']) ? realpath($_SERVER['DOCUMENT_ROOT']) : false;
$appDirectory = realpath(__DIR__);
if ($logDirectory === false || $appDirectory === false ||
    $logDirectory === $appDirectory || strpos($logDirectory, $appDirectory . '/') === 0 ||
    ($documentRoot !== false && ($documentRoot === '/' || $logDirectory === $documentRoot || strpos($logDirectory, $documentRoot . '/') === 0)) ||
    is_link($logFile)) {
    error_log('WhatsApp webhook: log directory must exist outside the application and document root, and the log must not be a symlink.');
    http_response_code(500);
    exit('Webhook configuration error');
}

$method = $_SERVER['REQUEST_METHOD'] ?? '';
$record = [
    'timestamp' => gmdate('c'),
    'method' => $method,
    'remote_address' => $_SERVER['REMOTE_ADDR'] ?? null,
];
$status = 405;
$response = 'Method not allowed';

if ($method === 'GET') {
    $mode = $_GET['hub_mode'] ?? null;
    $token = $_GET['hub_verify_token'] ?? null;
    $challenge = $_GET['hub_challenge'] ?? null;
    $record['mode'] = is_string($mode) ? $mode : null;
    $record['challenge'] = is_string($challenge) ? $challenge : null;

    if ($mode === 'subscribe' && is_string($token) && hash_equals($verifyToken, $token) && is_string($challenge)) {
        $status = 200;
        $response = $challenge;
        $record['outcome'] = 'verification_success';
    } else {
        $status = 403;
        $response = 'Verification failed';
        $record['outcome'] = 'verification_failed';
    }
} elseif ($method === 'POST') {
    $body = @file_get_contents('php://input');
    if ($body === false) {
        error_log('WhatsApp webhook: unable to read request body.');
        $status = 500;
        $response = 'Unable to read request';
        $record['outcome'] = 'body_read_failed';
    } else {
        $payload = json_decode($body, true);
        if (preg_match('//u', $body) === 1) {
            $record['body'] = $body;
        } else {
            $record['body_base64'] = base64_encode($body);
        }

        $signature = $_SERVER['HTTP_X_HUB_SIGNATURE_256'] ?? '';
        $expectedSignature = 'sha256=' . hash_hmac('sha256', $body, $appSecret);
        if (!is_string($signature) || !hash_equals($expectedSignature, $signature)) {
            $status = 403;
            $response = 'Invalid signature';
            $record['outcome'] = 'invalid_signature';
        } elseif (!is_array($payload) || ($payload['object'] ?? null) !== 'whatsapp_business_account' || !isset($payload['entry']) || !is_array($payload['entry'])) {
            $status = 400;
            $response = 'Invalid webhook payload';
            $record['outcome'] = 'invalid_payload';
        } else {
            $record['outcome'] = 'received';
            $record['event_types'] = [];
            foreach ($payload['entry'] as $entry) {
                if (!is_array($entry) || !isset($entry['changes']) || !is_array($entry['changes'])) {
                    continue;
                }
                foreach ($entry['changes'] as $change) {
                    $value = is_array($change) ? ($change['value'] ?? null) : null;
                    if (!is_array($value)) {
                        continue;
                    }
                    if (isset($value['statuses']) && is_array($value['statuses'])) {
                        $record['event_types']['statuses'] = true;
                    }
                    if (isset($value['messages']) && is_array($value['messages'])) {
                        $record['event_types']['messages'] = true;
                    }
                }
            }
            $record['event_types'] = array_keys($record['event_types']);
            $status = 200;
            $response = 'EVENT_RECEIVED';
        }
    }
} else {
    $record['outcome'] = 'method_not_allowed';
    header('Allow: GET, POST');
}

$record['response_status'] = $status;
$line = json_encode($record, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
if ($line === false) {
    error_log('WhatsApp webhook: unable to encode log entry.');
    http_response_code(500);
    exit('Webhook logging error');
}

$line .= "\n";
$oldUmask = umask(0077);
$written = @file_put_contents($logFile, $line, FILE_APPEND | LOCK_EX);
umask($oldUmask);
if ($written !== strlen($line)) {
    error_log('WhatsApp webhook: unable to write complete log entry.');
    http_response_code(500);
    exit('Webhook logging error');
}

http_response_code($status);
header('Content-Type: text/plain; charset=utf-8');
echo $response;
