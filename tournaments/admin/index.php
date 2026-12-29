<?php
session_start();
require_once __DIR__ . '/config.php';

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $u = trim($_POST['username'] ?? '');
    $p = $_POST['password'] ?? '';
    if (strtolower($u) === ADMIN_USER && $p === ADMIN_PASS) {
        $_SESSION['gw_admin'] = true;
        header('Location: dashboard.php');
        exit;
    }
    $error = 'Galat email ya password. Dobara try karo.';
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gw esports | Play •And• Win</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --blue: #1a6bf0; --dblue: #0b45b3; --muted: #6b7280; --border: #e5e7eb; }
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; -webkit-tap-highlight-color: transparent; }
        body { min-height: 100vh; display: flex; align-items: center; justify-content: center;
               background: linear-gradient(160deg, #0b45b3, #1a6bf0 55%, #4f8ef7); padding: 20px; }
        .container { background: #fff; border-radius: 24px; padding: 38px 30px; width: 100%; max-width: 400px; box-shadow: 0 20px 50px rgba(0,0,0,.25); }
        .header { text-align: center; margin-bottom: 24px; }
        .logo { width: 60px; height: 60px; margin: 0 auto 14px; border-radius: 18px;
                background: linear-gradient(135deg, #0b45b3, #1a6bf0); display: flex; align-items: center;
                justify-content: center; color: #fff; font-size: 26px; box-shadow: 0 8px 20px rgba(26,107,240,.35); }
        .header h2 { font-size: 20px; font-weight: 800; color: #111827; }
        .header p { font-size: 12.5px; color: var(--muted); margin-top: 4px; }
        .input-group { margin-bottom: 15px; }
        .input-wrapper { display: flex; align-items: center; gap: 11px; background: #f8fafc;
                         border: 1.5px solid var(--border); border-radius: 12px; padding: 13px 15px; transition: .2s; }
        .input-wrapper:focus-within { border-color: var(--blue); background: #fff; box-shadow: 0 0 0 3px rgba(26,107,240,.1); }
        .input-wrapper i { color: #94a3b8; font-size: 15px; width: 18px; text-align: center; }
        .input-wrapper input { border: none; background: transparent; padding: 0; font-size: 14px; flex: 1; outline: none; }
        .toggle { cursor: pointer; }
        .form-options { display: flex; justify-content: space-between; align-items: center; margin: 16px 0 20px; font-size: 12.5px; }
        .remember { display: flex; align-items: center; gap: 7px; cursor: pointer; color: var(--muted); }
        .remember input { width: 15px; height: 15px; accent-color: var(--blue); }
        .forgot { color: var(--blue); font-weight: 600; }
        .btn-submit { width: 100%; padding: 14px; background: linear-gradient(135deg, #1a6bf0, #0b45b3); color: #fff;
                      border: none; border-radius: 12px; font-size: 14.5px; font-weight: 700; cursor: pointer;
                      display: flex; align-items: center; justify-content: center; gap: 8px; transition: .2s; font-family: 'Poppins', sans-serif; }
        .btn-submit:active { transform: scale(.97); }
        .footer-link { text-align: center; font-size: 12.5px; color: var(--muted); margin-top: 20px; }
        .footer-link a { color: var(--blue); font-weight: 700; text-decoration: none; }
        .error { background: #fee2e2; color: #dc2626; border: 1px solid #fecaca; padding: 12px 15px;
                 border-radius: 12px; font-size: 13px; font-weight: 600; margin-bottom: 15px; text-align: center; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo"><i class="fa-solid fa-gamepad"></i></div>
            <h2>Welcome Back!</h2>
            <p>Login to your account to continue your gaming journey.</p>
        </div>

        <?php if ($error): ?><div class="error"><?= htmlspecialchars($error) ?></div><?php endif; ?>

        <form method="POST">
            <div class="input-group">
                <div class="input-wrapper">
                    <i class="fa-regular fa-envelope"></i>
                    <input type="text" name="username" placeholder="Email Address" required autocomplete="username">
                </div>
            </div>
            <div class="input-group">
                <div class="input-wrapper">
                    <i class="fa-solid fa-lock"></i>
                    <input type="password" name="password" id="pwd" placeholder="Password" required>
                    <i class="fa-regular fa-eye-slash toggle" onclick="var p=document.getElementById('pwd');p.type=p.type==='password'?'text':'password';this.classList.toggle('fa-eye');this.classList.toggle('fa-eye-slash');"></i>
                </div>
            </div>
            <div class="form-options">
                <label class="remember"><input type="checkbox"><span>Remember Me</span></label>
                <span class="forgot">Forgot Password?</span>
            </div>
            <button type="submit" class="btn-submit">Login <i class="fa-solid fa-right-to-bracket"></i></button>
        </form>

        <div class="footer-link">Don't have an account? <a href="#">Sign Up</a></div>
    </div>
</body>
</html>
