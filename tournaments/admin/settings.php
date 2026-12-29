<?php
require_once __DIR__ . '/auth.php';
$db = db();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $db->prepare('INSERT INTO settings (skey, svalue) VALUES (?, ?) ON DUPLICATE KEY UPDATE svalue = VALUES(svalue)')
       ->execute(['upi_id', trim($_POST['upi_id'] ?? '')]);
    $db->prepare('INSERT INTO settings (skey, svalue) VALUES (?, ?) ON DUPLICATE KEY UPDATE svalue = VALUES(svalue)')
       ->execute(['upi_id2', trim($_POST['upi_id2'] ?? '')]);
    $db->prepare('INSERT INTO settings (skey, svalue) VALUES (?, ?) ON DUPLICATE KEY UPDATE svalue = VALUES(svalue)')
       ->execute(['qr_toggle', !empty($_POST['qr_toggle']) ? '1' : '0']);
    flash('Settings save ho gayi — deposit page par turant update dikhega.');
    header('Location: settings.php'); exit;
}

page_start('Settings', 'settings.php');
show_flash();
?>
<div class="card" style="max-width:560px;">
    <h3 style="font-size:15px; font-weight:700; margin-bottom:6px;"><i class="fa-solid fa-qrcode"></i> Payment Settings</h3>
    <p style="font-size:12.5px; color:var(--text-muted); margin-bottom:8px;">
        Ye UPI IDs deposit page par QR 1 / QR 2 ke saath dikhti hain. QR images:
        <code>phonepay1.png</code> → UPI 1, <code>phonepay2.png</code> → UPI 2.
    </p>
    <form method="POST">
        <label>UPI ID 1 (QR 1 — phonepay1.png)</label>
        <input type="text" name="upi_id" value="<?= h(setting('upi_id')) ?>" placeholder="gwsarkarr@ybl">
        <label>UPI ID 2 (QR 2 — phonepay2.png)</label>
        <input type="text" name="upi_id2" value="<?= h(setting('upi_id2')) ?>" placeholder="dusra UPI ID (optional)">
        <label style="display:flex; align-items:center; gap:10px; margin-top:18px; cursor:pointer; text-transform:none; font-size:14px; letter-spacing:0;">
            <input type="checkbox" name="qr_toggle" style="width:18px; height:18px;" <?= setting('qr_toggle') === '0' ? '' : 'checked' ?>>
            QR code dikhao deposit page par
        </label>
        <button type="submit" class="btn btn-primary" style="margin-top:18px;"><i class="fa-solid fa-floppy-disk"></i> Save Settings</button>
    </form>
</div>
<?php page_end(); ?>
