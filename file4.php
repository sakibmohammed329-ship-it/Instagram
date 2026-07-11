<?php
require_once __DIR__ . '/includes/functions.php';

// Handle API requests
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $action = $_POST['action'] ?? '';

    switch ($action) {
        case 'add_order':
            // Place a new order
            $user_id = $_POST['user_id'] ?? 0;
            $service_id = $_POST['service_id'] ?? 0;
            $link = $_POST['link'] ?? '';
            $quantity = $_POST['quantity'] ?? 0;

            $result = placeOrder($user_id, $service_id, $link, $quantity);
            echo json_encode($result);
            break;

        case 'check_balance':
            // Check user balance
            $user_id = $_POST['user_id'] ?? 0;
            $user = getUser($user_id);
            echo json_encode(['balance' => $user['balance']]);
            break;

        case 'add_funds':
            // Add funds to user (for admin)
            if (!isAdmin()) {
                echo json_encode(['error' => 'Unauthorized']);
                exit();
            }
            $user_id = $_POST['user_id'] ?? 0;
            $amount = $_POST['amount'] ?? 0;
            if (addBalance($user_id, $amount)) {
                echo json_encode(['success' => true]);
            } else {
                echo json_encode(['error' => 'Failed to add balance']);
            }
            break;

        default:
            echo json_encode(['error' => 'Invalid action']);
    }
} else {
    echo json_encode(['error' => 'Invalid request method']);
}
?>