<?php
// Include config
require_once __DIR__ . '/../config.php';

// Check if user is logged in
function isLoggedIn() {
    return isset($_SESSION['user_id']);
}

// Check if user is admin
function isAdmin() {
    return isset($_SESSION['role']) && $_SESSION['role'] == 'admin';
}

// Redirect function
function redirect($url) {
    header("Location: $url");
    exit();
}

// Get user data
function getUser($user_id) {
    global $pdo;
    $stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
    $stmt->execute([$user_id]);
    return $stmt->fetch(PDO::FETCH_ASSOC);
}

// Get all services
function getServices() {
    global $pdo;
    $stmt = $pdo->query("SELECT * FROM services WHERE status = 'active'");
    return $stmt->fetchAll(PDO::FETCH_ASSOC);
}

// Get service by ID
function getService($service_id) {
    global $pdo;
    $stmt = $pdo->prepare("SELECT * FROM services WHERE id = ?");
    $stmt->execute([$service_id]);
    return $stmt->fetch(PDO::FETCH_ASSOC);
}

// Get API provider by ID
function getAPIProvider($provider_id) {
    global $pdo;
    $stmt = $pdo->prepare("SELECT * FROM api_providers WHERE id = ?");
    $stmt->execute([$provider_id]);
    return $stmt->fetch(PDO::FETCH_ASSOC);
}

// Place an order via API
function placeOrder($user_id, $service_id, $link, $quantity) {
    global $pdo;

    // Get service details
    $service = getService($service_id);
    if (!$service) return false;

    // Calculate price
    $price = $service['rate'] * $quantity;

    // Deduct balance from user
    $user = getUser($user_id);
    if ($user['balance'] < $price) {
        return ['error' => 'Insufficient balance'];
    }

    // Get API provider
    $provider = getAPIProvider(DEFAULT_API_PROVIDER);
    if (!$provider) return ['error' => 'API Provider not configured'];

    // Call SMM API to place order
    $api_response = callSMMAPI(
        $provider['api_url'],
        $provider['api_key'],
        $service['api_service_id'],
        $link,
        $quantity
    );

    if (isset($api_response['error'])) {
        return $api_response;
    }

    // Save order to database
    $stmt = $pdo->prepare("INSERT INTO orders (user_id, service_id, link, quantity, price, status, api_order_id)
                          VALUES (?, ?, ?, ?, ?, 'processing', ?)");
    $stmt->execute([$user_id, $service_id, $link, $quantity, $price, $api_response['order_id']]);

    // Deduct user balance
    $new_balance = $user['balance'] - $price;
    $pdo->exec("UPDATE users SET balance = $new_balance WHERE id = $user_id");

    return ['success' => true, 'order_id' => $pdo->lastInsertId()];
}

// Call SMM API (Example for JustAnotherPanel)
function callSMMAPI($api_url, $api_key, $service_id, $link, $quantity) {
    $post_data = [
        'key' => $api_key,
        'action' => 'add',
        'service' => $service_id,
        'link' => $link,
        'quantity' => $quantity
    ];

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $api_url);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $post_data);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    curl_close($ch);

    // Parse response (example for JAP API)
    if (strpos($response, 'ERROR') !== false) {
        return ['error' => $response];
    } else {
        return ['order_id' => trim($response)];
    }
}

// Add balance to user
function addBalance($user_id, $amount) {
    global $pdo;
    $user = getUser($user_id);
    $new_balance = $user['balance'] + $amount;
    $pdo->exec("UPDATE users SET balance = $new_balance WHERE id = $user_id");
    return true;
}
?>