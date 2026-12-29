<?php
require_once __DIR__ . '/auth.php';
$db = db();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = $_POST['id'] ?? '';
    $action = $_POST['action'] ?? '';

    if ($action === 'ban' || $action === 'unban') {
        $db->prepare('UPDATE users SET banned = ? WHERE id = ?')->execute([$action === 'ban' ? 1 : 0, $id]);
        flash($action === 'ban' ? 'Player ban kar diya.' : 'Player unban ho gaya.', $action === 'ban' ? 'error' : 'success');
    }

    if ($action === 'balance') {
        $add = is_numeric($_POST['adjust'] ?? null) ? (float)$_POST['adjust'] : 0;
        $field = ($_POST['wallet_type'] ?? 'deposit') === 'winning' ? 'winning_balance' : 'deposit_balance';
        if ($add != 0) {
            $db->prepare("UPDATE users SET $field = GREATEST($field + ?, 0) WHERE id=?")->execute([$add, $id]);
            flash('Balance adjust ho gaya (' . ($add > 0 ? '+' : '') . $add . ').');
        }
    }
    header('Location: users.php'); exit;
}

$q = trim($_GET['q'] ?? '');
$st = $db->prepare(
    'SELECT u.*,
        (SELECT COUNT(*) FROM joins j WHERE j.user_id = u.id) AS total_joins
     FROM users u
     ' . ($q !== '' ? 'WHERE u.game_name LIKE :q OR u.email LIKE :q OR u.game_uid LIKE :q' : '') . '
     ORDER BY u.created_at DESC LIMIT 200'
);
$st->execute($q !== '' ? [':q' => "%$q%"] : []);
$list = $st->fetchAll();

page_start('Users', 'users.php');
show_flash();
?>
<div class="card">
    <form method="GET" style="display:flex; gap:10px; margin-bottom:16px;">
        <input type="text" name="q" value="<?= h($q) ?>" placeholder="Naam, email ya Game UID se dhundo..." style="flex:1;">
        <button class="btn btn-primary"><i class="fa-solid fa-magnifying-glass"></i></button>
    </form>

    <?php if (!$list): ?>
        <p style="color:var(--text-muted); font-size:13px;">Koi player nahi mila.</p>
    <?php else: ?>
        <table>
            <tr><th>Player</th><th>Game UID</th><th>Deposit</th><th>Winning</th><th>Joins</th><th>Status</th><th>Balance Adjust</th><th></th></tr>
            <?php foreach ($list as $u): ?>
            <tr>
                <td>
                    <strong><?= h($u['game_name']) ?></strong><br>
                    <small style="color:var(--text-muted);"><?= h($u['email']) ?></small>
                </td>
                <td style="font-family:monospace;"><?= h($u['game_uid'] ?? '—') ?></td>
                <td style="font-weight:700;">₹<?= number_format($u['deposit_balance'], 2) ?></td>
                <td style="font-weight:700; color:var(--success);">₹<?= number_format($u['winning_balance'], 2) ?></td>
                <td><?= $u['total_joins'] ?></td>
                <td><?= $u['banned'] ? '<span class="badge badge-rejected">Banned</span>' : '<span class="badge badge-approved">Active</span>' ?></td>
                <td>
                    <form method="POST" style="display:flex; gap:6px; align-items:center;">
                        <input type="hidden" name="action" value="balance">
                        <input type="hidden" name="id" value="<?= $u['id'] ?>">
                        <input type="number" step="0.01" name="adjust" placeholder="±₹" style="width:90px; padding:7px 10px; font-size:12px;">
                        <select name="wallet_type" style="width:100px; padding:7px; font-size:12px;">
                            <option value="deposit">Deposit</option>
                            <option value="winning">Winning</option>
                        </select>
                        <button class="btn btn-sm btn-primary"><i class="fa-solid fa-check"></i></button>
                    </form>
                </td>
                <td>
                    <form method="POST" onsubmit="return confirm('Confirm?')">
                        <input type="hidden" name="action" value="<?= $u['banned'] ? 'unban' : 'ban' ?>">
                        <input type="hidden" name="id" value="<?= $u['id'] ?>">
                        <button class="btn btn-sm <?= $u['banned'] ? 'btn-green' : 'btn-red' ?>">
                            <?= $u['banned'] ? 'Unban' : 'Ban' ?>
                        </button>
                    </form>
                </td>
            </tr>
            <?php endforeach; ?>
        </table>
    <?php endif; ?>
</div>
<?php page_end(); ?>
