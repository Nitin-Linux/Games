<?php
require_once __DIR__ . '/auth.php';
$db = db();

$stats = [
    'users'       => $db->query('SELECT COUNT(*) FROM users')->fetchColumn(),
    'tournaments' => $db->query("SELECT COUNT(*) FROM tournaments WHERE status != 'completed'")->fetchColumn(),
    'dep_pending' => $db->query("SELECT COUNT(*) FROM deposits WHERE status = 'pending'")->fetchColumn(),
    'dep_amount'  => $db->query("SELECT COALESCE(SUM(amount),0) FROM deposits WHERE status = 'pending'")->fetchColumn(),
    'wd_pending'  => $db->query("SELECT COUNT(*) FROM withdrawals WHERE status = 'pending'")->fetchColumn(),
    'wd_amount'   => $db->query("SELECT COALESCE(SUM(amount),0) FROM withdrawals WHERE status = 'pending'")->fetchColumn(),
    'joins'       => $db->query('SELECT COUNT(*) FROM joins')->fetchColumn(),
    'wallet'      => $db->query('SELECT COALESCE(SUM(deposit_balance + winning_balance),0) FROM users')->fetchColumn(),
];

$recentDeps = $db->query(
    'SELECT d.*, u.game_name FROM deposits d JOIN users u ON u.id = d.user_id
     ORDER BY d.created_at DESC LIMIT 5'
)->fetchAll();

page_start('Dashboard', 'dashboard.php');
show_flash();
?>
<div class="stat-grid">
    <div class="stat-card"><div class="icon bg-blue"><i class="fa-solid fa-users"></i></div><h3><?= $stats['users'] ?></h3><p>Players</p></div>
    <div class="stat-card"><div class="icon bg-green"><i class="fa-solid fa-trophy"></i></div><h3><?= $stats['tournaments'] ?></h3><p>Active Tournaments</p></div>
    <div class="stat-card"><div class="icon bg-amber"><i class="fa-solid fa-hourglass-half"></i></div><h3><?= $stats['dep_pending'] ?> (₹<?= number_format($stats['dep_amount'], 2) ?>)</h3><p>Pending Deposits</p></div>
    <div class="stat-card"><div class="icon bg-red"><i class="fa-solid fa-money-bill-transfer"></i></div><h3><?= $stats['wd_pending'] ?> (₹<?= number_format($stats['wd_amount'], 2) ?>)</h3><p>Pending Withdrawals</p></div>
    <div class="stat-card"><div class="icon bg-green"><i class="fa-solid fa-bolt"></i></div><h3><?= $stats['joins'] ?></h3><p>Total Joins</p></div>
    <div class="stat-card"><div class="icon bg-blue"><i class="fa-solid fa-wallet"></i></div><h3>₹<?= number_format($stats['wallet'], 2) ?></h3><p>Total Wallet Balance</p></div>
</div>

<div class="card">
    <h3 style="font-size:15px; font-weight:700; margin-bottom:14px;"><i class="fa-solid fa-clock-rotate-left"></i> Recent Deposits</h3>
    <?php if (!$recentDeps): ?>
        <p style="color:var(--text-muted); font-size:13px;">Abhi koi deposit nahi aaya.</p>
    <?php else: ?>
        <table>
            <tr><th>Player</th><th>Amount</th><th>Txn ID</th><th>Status</th><th>Date</th></tr>
            <?php foreach ($recentDeps as $d): ?>
            <tr>
                <td><strong><?= h($d['game_name']) ?></strong></td>
                <td>₹<?= number_format($d['amount'], 2) ?></td>
                <td style="font-family:monospace; font-size:12px;"><?= h($d['txn_id']) ?></td>
                <td><span class="badge badge-<?= h($d['status']) ?>"><?= h($d['status']) ?></span></td>
                <td><?= date('d M Y, h:i A', strtotime($d['created_at'])) ?></td>
            </tr>
            <?php endforeach; ?>
        </table>
    <?php endif; ?>
</div>
<?php page_end(); ?>
