<?php
require_once __DIR__ . '/auth.php';
$db = db();
$cats = categories();

// CREATE / UPDATE / DELETE
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    if ($action === 'save') {
        $fields = [
            'category_id', 'name', 'details', 'image', 'match_date', 'match_time',
            'room_id', 'room_pass', 'status'
        ];
        $nums = ['prize_pool', 'per_kill', 'entry_fee', 'min_level', 'max_level', 'total_slots'];

        $data = [];
        foreach ($fields as $f) { $data[$f] = trim($_POST[$f] ?? '') ?: null; }
        foreach ($nums as $f) { $data[$f] = is_numeric($_POST[$f] ?? null) ? $_POST[$f] : 0; }
        if (empty($data['category_id']) || empty($data['name'])) {
            flash('Category aur Name zaroori hain.', 'error');
        } else {
            if (!empty($_POST['id'])) {
                $st = $db->prepare('UPDATE tournaments SET category_id=?, name=?, details=?, image=?, prize_pool=?, per_kill=?, entry_fee=?, min_level=?, max_level=?, total_slots=?, match_date=?, match_time=?, room_id=?, room_pass=?, status=? WHERE id=?');
                $st->execute([...array_values($data), $_POST['id']]);
                flash('Tournament update ho gaya.');
            } else {
                $st = $db->prepare('INSERT INTO tournaments (category_id, name, details, image, prize_pool, per_kill, entry_fee, min_level, max_level, total_slots, match_date, match_time, room_id, room_pass, status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
                $st->execute(array_values($data));
                flash('Naya tournament ban gaya — ab players ko dikh raha hoga.');
            }
        }
        header('Location: tournaments.php'); exit;
    }

    if ($action === 'delete') {
        $db->prepare('DELETE FROM tournaments WHERE id = ?')->execute([$_POST['id']]);
        flash('Tournament delete ho gaya.');
        header('Location: tournaments.php'); exit;
    }

    if ($action === 'complete') {
        $db->prepare("UPDATE tournaments SET status='completed', prize_distributed=1 WHERE id=?")->execute([$_POST['id']]);
        flash('Tournament completed mark ho gaya — room details players ko dikhne lagengi.');
        header('Location: tournaments.php'); exit;
    }
}

$list = $db->query('SELECT * FROM tournaments ORDER BY created_at DESC')->fetchAll();
$edit = null;
if (!empty($_GET['edit'])) {
    $st = $db->prepare('SELECT * FROM tournaments WHERE id = ?');
    $st->execute([$_GET['edit']]);
    $edit = $st->fetch();
}

page_start('Tournaments', 'tournaments.php');
show_flash();
?>
<div class="card">
    <h3 style="font-size:15px; font-weight:700; margin-bottom:6px;">
        <i class="fa-solid fa-<?= $edit ? 'pen' : 'plus' ?>"></i> <?= $edit ? 'Edit Tournament' : 'Naya Tournament Banao' ?>
    </h3>
    <form method="POST">
        <input type="hidden" name="action" value="save">
        <input type="hidden" name="id" value="<?= h($edit['id'] ?? '') ?>">
        <div class="form-grid">
            <div>
                <label>Category *</label>
                <select name="category_id" required>
                    <?php foreach ($cats as $slug => $label): ?>
                        <option value="<?= $slug ?>" <?= ($edit['category_id'] ?? '') === $slug ? 'selected' : '' ?>><?= h($label) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div>
                <label>Match Name *</label>
                <input type="text" name="name" required value="<?= h($edit['name'] ?? '') ?>" placeholder="Br Full Map Solo">
            </div>
            <div>
                <label>Details / Map</label>
                <input type="text" name="details" value="<?= h($edit['details'] ?? 'Free Fire Match') ?>">
            </div>
            <div>
                <label>Image URL</label>
                <input type="text" name="image" value="<?= h($edit['image'] ?? '') ?>" placeholder="br-tournament.jpg">
            </div>
            <div>
                <label>Prize Pool (₹)</label>
                <input type="number" step="0.01" name="prize_pool" value="<?= h($edit['prize_pool'] ?? 0) ?>">
            </div>
            <div>
                <label>Per Kill (₹)</label>
                <input type="number" step="0.01" name="per_kill" value="<?= h($edit['per_kill'] ?? 0) ?>">
            </div>
            <div>
                <label>Entry Fee (₹)</label>
                <input type="number" step="0.01" name="entry_fee" value="<?= h($edit['entry_fee'] ?? 0) ?>">
            </div>
            <div>
                <label>Total Slots</label>
                <input type="number" name="total_slots" value="<?= h($edit['total_slots'] ?? 48) ?>">
            </div>
            <div>
                <label>Min Level</label>
                <input type="number" name="min_level" value="<?= h($edit['min_level'] ?? 1) ?>">
            </div>
            <div>
                <label>Max Level</label>
                <input type="number" name="max_level" value="<?= h($edit['max_level'] ?? 80) ?>">
            </div>
            <div>
                <label>Date</label>
                <input type="date" name="match_date" value="<?= h($edit['match_date'] ?? '') ?>">
            </div>
            <div>
                <label>Time</label>
                <input type="text" name="match_time" value="<?= h($edit['match_time'] ?? '') ?>" placeholder="8:00 PM">
            </div>
            <div>
                <label>Room ID</label>
                <input type="text" name="room_id" value="<?= h($edit['room_id'] ?? '') ?>">
            </div>
            <div>
                <label>Room Password</label>
                <input type="text" name="room_pass" value="<?= h($edit['room_pass'] ?? '') ?>">
            </div>
            <div>
                <label>Status</label>
                <select name="status">
                    <?php foreach (['upcoming', 'live', 'completed'] as $s): ?>
                        <option value="<?= $s ?>" <?= ($edit['status'] ?? 'upcoming') === $s ? 'selected' : '' ?>><?= ucfirst($s) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
        </div>
        <div style="margin-top:18px; display:flex; gap:10px;">
            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> <?= $edit ? 'Update' : 'Create' ?></button>
            <?php if ($edit): ?><a href="tournaments.php" class="btn" style="background:#f1f5f9; color:var(--text-dark);">Cancel</a><?php endif; ?>
        </div>
    </form>
</div>

<div class="card">
    <h3 style="font-size:15px; font-weight:700; margin-bottom:14px;"><i class="fa-solid fa-list"></i> Saare Tournaments (<?= count($list) ?>)</h3>
    <?php if (!$list): ?>
        <p style="color:var(--text-muted); font-size:13px;">Abhi koi tournament nahi — upar se banao.</p>
    <?php else: ?>
        <table>
            <tr><th>Match</th><th>Category</th><th>Prize</th><th>Fee</th><th>Slots</th><th>Status</th><th>Actions</th></tr>
            <?php foreach ($list as $t): ?>
            <tr>
                <td>
                    <strong><?= h($t['name']) ?></strong><br>
                    <small style="color:var(--text-muted);"><?= h($t['match_time'] ?? '') ?><?= $t['match_date'] ? ' • ' . date('d M', strtotime($t['match_date'])) : '' ?></small>
                </td>
                <td><span class="badge badge-upcoming"><?= h($cats[$t['category_id']] ?? $t['category_id']) ?></span></td>
                <td>₹<?= number_format($t['prize_pool'], 0) ?></td>
                <td>₹<?= number_format($t['entry_fee'], 0) ?></td>
                <td><?= $t['joined_count'] ?>/<?= $t['total_slots'] ?></td>
                <td><span class="badge badge-<?= h($t['status']) ?>"><?= h($t['status']) ?></span></td>
                <td style="white-space:nowrap;">
                    <a class="btn btn-sm" style="background:#eff6ff; color:var(--primary-blue);" href="?edit=<?= $t['id'] ?>"><i class="fa-solid fa-pen"></i></a>
                    <?php if ($t['status'] !== 'completed'): ?>
                    <form method="POST" style="display:inline;" onsubmit="return confirm('Complete + distribute mark karein?')">
                        <input type="hidden" name="action" value="complete"><input type="hidden" name="id" value="<?= $t['id'] ?>">
                        <button class="btn btn-sm btn-green"><i class="fa-solid fa-check"></i></button>
                    </form>
                    <?php endif; ?>
                    <form method="POST" style="display:inline;" onsubmit="return confirm('Delete karein? Wapas nahi aayega!')">
                        <input type="hidden" name="action" value="delete"><input type="hidden" name="id" value="<?= $t['id'] ?>">
                        <button class="btn btn-sm btn-red"><i class="fa-solid fa-trash"></i></button>
                    </form>
                </td>
            </tr>
            <?php endforeach; ?>
        </table>
    <?php endif; ?>
</div>
<?php page_end(); ?>
