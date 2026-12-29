<?php
require_once __DIR__ . '/auth.php';
$db = db();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = $_POST['id'] ?? '';
    $action = $_POST['action'] ?? '';

    $st = $db->prepare('SELECT w.*, u.game_name, u.deposit_balance, u.winning_balance FROM withdrawals w JOIN users u ON u.id = w.user_id WHERE w.id = ? AND w.status = "pending"');
    $st->execute([$id]);
    $wd = $st->fetch();

    if ($wd) {
        if ($action === 'approve') {
            $db->beginTransaction();
            $db->prepare("UPDATE withdrawals SET status='approved' WHERE id=?")->execute([$id]);
            $db->prepare('UPDATE users SET winning_balance = GREATEST(winning_balance - ?, 0), deposit_balance = GREATEST(deposit_balance - GREATEST(? - winning_balance, 0), 0) WHERE id=?')
               ->execute([$wd['amount'], $wd['amount'], $wd['user_id']]);
            $db->commit();
            flash('Withdrawal APPROVED — ₹' . number_format($wd['amount'], 2) . ' ' . $wd['game_name'] . ' ko transfer kar do (' . $wd['destination'] . ').');
        } elseif ($action === 'reject') {
            $db->prepare("UPDATE withdrawals SET status='rejected' WHERE id=?")->execute([$id]);
            flash('Withdrawal REJECT kar diya — paisa wapas wallet me (cut nahi hua tha).', 'error');
        }
    }
    header('Location: withdrawals.php'); exit;
}

$filter = $_GET['status'] ?? 'pending';
$where = in_array($filter, ['pending', 'approved', 'rejected']) ? "WHERE w.status = '$filter'" : '';
$list = $db->query(
    "SELECT w.*, u.game_name, u.email FROM withdrawals w JOIN users u ON u.id = w.user_id $where ORDER BY w.created_at DESC"
)->fetchAll();

page_start('Withdrawals', 'withdrawals.php');
show_flash();
?>
<div style="display:flex; gap:8px; margin-bottom:18px;">
    <?php foreach (['pending' => 'Pending', 'approved' => 'Approved', 'rejected' => 'Rejected', 'all' => 'All'] as $k => $label): ?>
        <a href="?status=<?= $k ?>" class="btn btn-sm" style="<?= $filter === $k ? 'background:var(--primary-blue); color:#fff;' : 'background:#fff; color:var(--text-dark); border:1px solid var(--border);' ?>"><?= $label ?></a>
    <?php endforeach; ?>
</div>

<div class="card">
    <?php if (!$list): ?>
        <p style="color:var(--text-muted); font-size:13px;">Koi <?= h($filter) ?> withdrawal nahi.</p>
    <?php else: ?>
        <table>
            <tr><th>Player</th><th>Amount</th><th>Method</th><th>Destination</th><th>Date</th><th>Status</th><th>Actions</th></tr>
            <?php foreach ($list as $w): ?>
            <tr>
                <td><strong><?= h($w['game_name']) ?></strong><br><small style="color:var(--text-muted);"><?= h($w['email']) ?></small></td>
                <td style="font-weight:800; color:var(--danger);">₹<?= number_format($w['amount'], 2) ?></td>
                <td><span class="badge badge-upcoming"><?= h(strtoupper($w['method'])) ?></span></td>
                <td style="font-family:monospace; font-size:12px;"><?= h($w['destination']) ?></td>
                <td><?= date('d M, h:i A', strtotime($w['created_at'])) ?></td>
                <td><span class="badge badge-<?= h($w['status']) ?>"><?= h($w['status']) ?></span></td>
                <td>
                    <?php if ($w['status'] === 'pending'): ?>
                        <form method="POST" style="display:inline;">
                            <input type="hidden" name="action" value="approve"><input type="hidden" name="id" value="<?= $w['id'] ?>">
                            <button class="btn btn-sm btn-green"><i class="fa-solid fa-check"></i> Paid</button>
                        </form>
                        <form method="POST" style="display:inline;">
                            <input type="hidden" name="action" value="reject"><input type="hidden" name="id" value="<?= $w['id'] ?>">
                            <button class="btn btn-sm btn-red"><i class="fa-solid fa-xmark"></i> Reject</button>
                        </form>
                    <?php endif; ?>
                </td>
            </tr>
            <?php endforeach; ?>
        </table>
    <?php endif; ?>
</div>
<?php page_end(); ?>
