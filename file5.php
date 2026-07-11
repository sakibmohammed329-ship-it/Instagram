<?php
require_once __DIR__ . '/../includes/functions.php';

// Check if user is logged in
if (!isLoggedIn()) {
    redirect('../login.php');
}

$user = getUser($_SESSION['user_id']);
$services = getServices();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - <?php echo SITE_NAME; ?></title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">
    <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container">
            <a class="navbar-brand" href="#"><?php echo SITE_NAME; ?></a>
            <div class="collapse navbar-collapse">
                <ul class="navbar-nav me-auto">
                    <li class="nav-item"><a class="nav-link" href="dashboard.php">Dashboard</a></li>
                    <li class="nav-item"><a class="nav-link" href="orders.php">My Orders</a></li>
                    <li class="nav-item"><a class="nav-link" href="add_funds.php">Add Funds</a></li>
                </ul>
                <ul class="navbar-nav">
                    <li class="nav-item"><span class="nav-link">Balance: $<?php echo number_format($user['balance'], 2); ?></span></li>
                    <li class="nav-item"><a class="nav-link" href="../logout.php">Logout</a></li>
                </ul>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <div class="container mt-4">
        <h2>Welcome, <?php echo htmlspecialchars($user['username']); ?></h2>

        <div class="row mt-4">
            <?php foreach ($services as $service): ?>
                <div class="col-md-4 mb-4">
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title"><?php echo htmlspecialchars($service['name']); ?></h5>
                            <p class="card-text"><?php echo htmlspecialchars($service['description']); ?></p>
                            <p><strong>Price:</strong> $<?php echo number_format($service['rate'], 2); ?> per 1000</p>
                            <p><strong>Min/Max:</strong> <?php echo $service['min']; ?> - <?php echo $service['max']; ?></p>

                            <!-- Order Form -->
                            <form method="POST" action="../api.php" class="order-form">
                                <input type="hidden" name="action" value="add_order">
                                <input type="hidden" name="user_id" value="<?php echo $user['id']; ?>">
                                <input type="hidden" name="service_id" value="<?php echo $service['id']; ?>">

                                <div class="mb-2">
                                    <label class="form-label">Link</label>
                                    <input type="text" name="link" class="form-control" placeholder="https://instagram.com/username" required>
                                </div>

                                <div class="mb-2">
                                    <label class="form-label">Quantity</label>
                                    <input type="number" name="quantity" class="form-control" min="<?php echo $service['min']; ?>" max="<?php echo $service['max']; ?>" required>
                                </div>

                                <button type="submit" class="btn btn-primary w-100">Order Now</button>
                            </form>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- JavaScript -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        // Handle form submission via AJAX
        document.querySelectorAll('.order-form').forEach(form => {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const formData = new FormData(form);
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData
                });
                const result = await response.json();
                if (result.success) {
                    alert('Order placed successfully!');
                    window.location.reload();
                } else {
                    alert('Error: ' + (result.error || 'Failed to place order'));
                }
            });
        });
    </script>
</body>
</html>