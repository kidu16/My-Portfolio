<?php
/**
 * contact.php — Contact Form Handler
 * Dawit Tesfaye | IT Graduate Portfolio
 *
 * Accepts POST requests from the contact form,
 * validates all inputs server-side, saves the message
 * to MySQL, and returns a JSON response.
 *
 * Supports both AJAX (X-Requested-With header) and
 * standard form POST (redirects back to index.html).
 */

declare(strict_types=1);

/* ============================================================
   DATABASE CONFIGURATION
   Update these values to match your environment.
   ============================================================ */
define('DB_HOST',    'localhost');
define('DB_NAME',    'portfolio_db');
define('DB_USER',    'root');        // change in production
define('DB_PASS',    '');            // change in production
define('DB_CHARSET', 'utf8mb4');

/* ============================================================
   HELPERS
   ============================================================ */

/**
 * Send a JSON response and terminate execution.
 *
 * @param bool   $success
 * @param string $message  Human-readable message for the UI.
 * @param int    $code     HTTP status code.
 */
function jsonResponse(bool $success, string $message, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

/**
 * Sanitise a string: strip tags, trim whitespace, convert special chars.
 */
function clean(string $value): string
{
    return htmlspecialchars(strip_tags(trim($value)), ENT_QUOTES, 'UTF-8');
}

/**
 * Return a PDO connection (throws PDOException on failure).
 */
function getDB(): PDO
{
    $dsn = sprintf(
        'mysql:host=%s;dbname=%s;charset=%s',
        DB_HOST, DB_NAME, DB_CHARSET
    );

    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];

    return new PDO($dsn, DB_USER, DB_PASS, $options);
}

/* ============================================================
   RATE LIMIT (simple session-based: max 3 submissions / 10 min)
   ============================================================ */
session_start();

$now = time();
$windowSeconds = 600; // 10 minutes
$maxSubmits    = 3;

if (!isset($_SESSION['contact_submissions'])) {
    $_SESSION['contact_submissions'] = [];
}

// Remove timestamps outside the window
$_SESSION['contact_submissions'] = array_filter(
    $_SESSION['contact_submissions'],
    fn($ts) => ($now - $ts) < $windowSeconds
);

if (count($_SESSION['contact_submissions']) >= $maxSubmits) {
    jsonResponse(false, '⏳ Too many submissions. Please wait a few minutes and try again.', 429);
}

/* ============================================================
   ONLY ACCEPT POST
   ============================================================ */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(false, 'Method not allowed.', 405);
}

/* ============================================================
   COLLECT & VALIDATE INPUT
   ============================================================ */
$name    = clean($_POST['name']    ?? '');
$email   = clean($_POST['email']   ?? '');
$subject = clean($_POST['subject'] ?? '');
$message = clean($_POST['message'] ?? '');

$errors = [];

// Name
if (mb_strlen($name) < 2) {
    $errors[] = 'Name must be at least 2 characters.';
} elseif (mb_strlen($name) > 100) {
    $errors[] = 'Name must be 100 characters or fewer.';
}

// Email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please provide a valid email address.';
} elseif (mb_strlen($email) > 254) {
    $errors[] = 'Email address is too long.';
}

// Subject (optional, but cap length)
if (mb_strlen($subject) > 150) {
    $subject = mb_substr($subject, 0, 150);
}

// Message
if (mb_strlen($message) < 10) {
    $errors[] = 'Message must be at least 10 characters.';
} elseif (mb_strlen($message) > 3000) {
    $errors[] = 'Message must be 3000 characters or fewer.';
}

if (!empty($errors)) {
    jsonResponse(false, implode(' ', $errors), 422);
}

/* ============================================================
   HONEYPOT CHECK  (spam bot trap — hidden field "website")
   ============================================================ */
if (!empty($_POST['website'])) {
    // Bot filled the hidden field — silently discard
    jsonResponse(true, '✅ Thank you! Your message has been sent successfully.');
}

/* ============================================================
   SAVE TO DATABASE
   ============================================================ */
try {
    $pdo = getDB();

    $stmt = $pdo->prepare(
        'INSERT INTO contact_messages
            (name, email, subject, message, ip_address, created_at)
         VALUES
            (:name, :email, :subject, :message, :ip, NOW())'
    );

    $stmt->execute([
        ':name'    => $name,
        ':email'   => $email,
        ':subject' => $subject ?: '(no subject)',
        ':message' => $message,
        ':ip'      => $_SERVER['REMOTE_ADDR'] ?? 'unknown',
    ]);

} catch (PDOException $e) {
    // Log full error server-side; never expose to client
    error_log('[Portfolio Contact] DB Error: ' . $e->getMessage());
    jsonResponse(false, '❌ A server error occurred. Please try again later.', 500);
}

/* ============================================================
   OPTIONAL: SEND EMAIL NOTIFICATION
   Uncomment and configure if your server supports mail().
   ============================================================ */
/*
$to      = 'dawit@example.com';
$subject_mail = 'New Portfolio Contact: ' . $subject;
$body    = "Name: $name\nEmail: $email\nSubject: $subject\n\nMessage:\n$message";
$headers = "From: noreply@yourdomain.com\r\nReply-To: $email\r\nX-Mailer: PHP/" . phpversion();
mail($to, $subject_mail, $body, $headers);
*/

/* ============================================================
   RECORD SUBMISSION TIMESTAMP FOR RATE LIMIT
   ============================================================ */
$_SESSION['contact_submissions'][] = $now;

/* ============================================================
   RESPOND
   ============================================================ */
jsonResponse(true, '✅ Thank you, ' . $name . '! Your message has been received. I\'ll get back to you soon.');
