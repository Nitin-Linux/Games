<?php
// GW Esports Admin — Config (apne server ke hisaab se bhar do)
// ⚠️ Ye file kabhi publicly commit mat karna live creds ke saath —
//    is demo repo me placeholders hain.

session_start();

define('DB_HOST', 'localhost');
define('DB_NAME', 'gw_esports');
define('DB_USER', 'root');
define('DB_PASS', '');

// Admin login (hardcoded — jaise tere frontend me hai)
define('ADMIN_USER', 'gwsarkarr');
define('ADMIN_PASS', 'gwhunterr');

// Site ka base URL (redirects ke liye)
define('SITE_URL', 'https://www.gwesports.com');

function db(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $pdo = new PDO(
            'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
            DB_USER,
            DB_PASS,
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
        );
    }
    return $pdo;
}

function setting(string $key, string $default = ''): string {
    $st = db()->prepare('SELECT svalue FROM settings WHERE skey = ?');
    $st->execute([$key]);
    $v = $st->fetchColumn();
    return $v === false ? $default : $v;
}

// Categories — frontend ke slugs se exactly match (match_list.php?category=...)
function categories(): array {
    return [
        'free'         => 'Free Match',
        '1v1'          => '1 v 1 Match',
        '1v1_loanwolf' => '1 v 1 Lone wolf',
        '2v2'          => '2 v 2 Match',
        '2v2_loanwolf' => '2 v 2 Lone wolf',
        '3v3'          => '3 v 3 Match',
        '4v4'          => '4 v 4 Clash',
        '6v6'          => '6 v 6 Match',
        'rank'         => 'Classic Rank Tournament',
    ];
}
