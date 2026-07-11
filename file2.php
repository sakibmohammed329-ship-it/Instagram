<?php
// Database Configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'smmpanel');

// Site Settings
define('SITE_NAME', 'MySMM Panel');
define('SITE_URL', 'http://localhost/smmpanel');
define('ADMIN_EMAIL', 'admin@yoursmmpanel.com');

// API Settings (Default API Provider)
define('DEFAULT_API_PROVIDER', 1); // ID from `api_providers` table

// Start Session
session_start();

// Database Connection
try {
    $pdo = new PDO("mysql:host=" . DB_HOST . ";dbname=" . DB_NAME, DB_USER, DB_PASS);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Database Connection Failed: " . $e->getMessage());
}
?>