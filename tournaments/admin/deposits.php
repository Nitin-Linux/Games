<?php
require_once __DIR__ . '/auth.php';
$db = db();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = $_POST['id'] ?? '';
    $action = $_POST['action'] ?? '';

    $st = $db->prepare('SELECT d.*, u.game_name, u.deposit_balance FROM deposits d JOIN users u ON u.id = d.user_id WHERE d.id = ? AND d.status = "pending"');
    $st->execute([$id]);
    $dep = $st->fetch();

    if ($dep) {
        if ($action === 'approve') {
            $db->beginTransaction();
            $db->prepare("UPDATE deposits SET status='approved' WHERE id=?")->execute([$id]);
            $db->prepare('UPDATE users SET deposit_balance = deposit_balance + ? WHERE id=?')->execute([$dep['amount'], $dep['user_id']]);
            $db->commit();
            flash('Deposit APPROVED — ₹' . number_format($dep['amount'], 2) . ' ' . $dep['game_name'] . ' ke wallet me add ho gaya.');
        } elseif ($action === 'reject') {
            $db->prepare("UPDATE deposits SET status='rejected' WHERE id=?")->execute([$id]);
            flash('Deposit REJECT kar diya.', 'error');
        }
    }
    header('Location: deposits.php'); exit;
}

$filter = $_GET['status'] ?? 'pending';
$where = in_array($filter, ['pending', 'approved', 'rejected']) ? "WHERE d.status = '$filter'" : '';
$list = $db->query(
    "SELECT d.*, u.game_name, u.email FROM deposits d JOIN users u ON u.id = d.user_id $where ORDER BY d.created_at DESC"
)->fetchAll();

page_start('Deposits', 'deposits.php');
show_flash();
?>
<div style="display:flex; gap:8px; margin-bottom:18px;">
    <?php foreach (['pending' => 'Pending', 'approved' => 'Approved', 'rejected' => 'Rejected', 'all' => 'All'] as $k => $label): ?>
        <a href="?status=<?= $k ?>" class="btn btn-sm" style="<?= $filter === $k ? 'background:var(--primary-blue); color:#fff;' : 'background:#fff; color:var(--text-dark); border:1px solid var(--border);' ?>"><?= $label ?></a>
    <?php endforeach; ?>
</div>

<div class="card">
    <?php if (!$list): ?>
        <p style="color:var(--text-muted); font-size:13px;">Koi <?= h($filter) ?> deposit nahi.</p>
    <?php else: ?>
        <table>
            <tr><th>Player</th><th>Amount</th><th>Txn / Order ID</th><th>Method</th><th>Date</th><th>Status</th><th>Actions</th></tr>
            <?php foreach ($list as $d): ?>
            <tr>
                <td><strong><?= h($d['game_name']) ?></strong><br><small style="color:var(--text-muted);"><?= h($d['email']) ?></small></td>
                <td style="font-weight:800; color:var(--primary-blue);">₹<?= number_format($d['amount'], 2) ?></td>
                <td style="font-family:monospace; font-size:12px;"><?= h($d['txn_id']) ?></td>
                <td><?= h($d['method']) ?></td>
                <td><?= date('d M, h:i A', strtotime($d['created_at'])) ?></td>
                <td><span class="badge badge-<?= h($d['status']) ?>"><?= h($d['status']) ?></span></td>
                <td>
                    <?php if ($d['status'] === 'pending'): ?>
                        <form method="POST" style="display:inline;">
                            <input type="hidden" name="action" value="approve"><input type="hidden" name="id" value="<?= $d['id'] ?>">
                            <button class="btn btn-sm btn-green"><i class="fa-solid fa-check"></i> Approve</button>
                        </form>
                        <form method="POST" style="display:inline;">
                            <input type="hidden" name="action" value="reject"><input type="hidden" name="id" value="<?= $d['id'] ?>">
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
