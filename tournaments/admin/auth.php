<?php
require_once __DIR__ . '/config.php';

if (empty($_SESSION['gw_admin'])) {
    header('Location: index.php');
    exit;
}

function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }

function page_start(string $title, string $active = ''): void {
    $nav = [
        'dashboard.php'   => ['fa-gauge-high', 'Dashboard'],
        'tournaments.php' => ['fa-trophy', 'Tournaments'],
        'deposits.php'    => ['fa-arrow-down', 'Deposits'],
        'withdrawals.php' => ['fa-arrow-up', 'Withdrawals'],
        'users.php'       => ['fa-users', 'Users'],
        'settings.php'    => ['fa-gear', 'Settings'],
    ];
    ?>
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title><?= h($title) ?> | GW Esports Admin</title>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <link rel="stylesheet" href="style.css">
    </head>
    <body>
    <div class="admin-shell">
        <aside class="sidebar">
            <div class="brand"><i class="fa-solid fa-gamepad"></i> GW Admin</div>
            <nav>
                <?php foreach ($nav as $file => $item): ?>
                    <a href="<?= $file ?>" class="<?= basename($_SERVER['PHP_SELF']) === $file ? 'active' : '' ?>">
                        <i class="fa-solid <?= $item[0] ?>"></i> <?= $item[1] ?>
                    </a>
                <?php endforeach; ?>
                <a href="logout.php" class="logout"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
            </nav>
        </aside>
        <main class="main">
            <header class="topbar"><h1><?= h($title) ?></h1></header>
<?php }

function page_end(): void { ?>
        </main>
    </div>
    </body>
    </html>
<?php }

function flash(string $msg, string $type = 'success'): void {
    $_SESSION['flash'] = ['msg' => $msg, 'type' => $type];
}

function show_flash(): void {
    if (!empty($_SESSION['flash'])) {
        $f = $_SESSION['flash'];
        unset($_SESSION['flash']);
        echo '<div class="alert alert-' . h($f['type']) . '">' . h($f['msg']) . '</div>';
    }
}
