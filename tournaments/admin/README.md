# GW Esports — Admin Panel

**gwesports.com** ke frontend ka analyze karke banaya gaya admin panel (PHP + MySQL).
Design same: Poppins, blue gradient, white cards.

## Features
- **Login** — hardcoded `gwsarkarr` / `gwhunterr` (config.php me change kar sakte ho)
- **Dashboard** — players, active tournaments, pending deposits/withdrawals, total wallet
- **Tournaments** — Create/Edit/Delete (category, prize, per-kill, entry fee, slots, level, date/time, room ID/pass), Complete + Distribute button
- **Deposits** — Approve (wallet me paisa add, transaction safe) / Reject, status filters
- **Withdrawals** — Paid mark (winning → deposit se deduct) / Reject, filters
- **Users** — search, balance adjust (deposit/winning), Ban/Unban
- **Settings** — UPI ID 1/2 + QR toggle (deposit page inhi ko padhta hai)

## Setup
1. `schema.sql` import karo: `mysql -u root -p < schema.sql`
2. `config.php` me DB credentials bharo
3. Files server pe upload karo (e.g. `gwesports.com/admin/`)
4. **Security:** live server pe `config.php` ko web-access se bahar rakho ya `.htaccess` se protect karo
5. Admin password change karna ho to `config.php` me `ADMIN_PASS` badlo

## Frontend Integration
Ye tables frontend ke flow se match karte hain:
- `match_list.php` → `tournaments` table (category_id = free/1v1/2v2/... slugs)
- `join_match` AJAX → `joins` + wallet deduct
- `create_order.php` (payment gateway) → `deposits`
- deposit page QR step → `settings.upi_id` / `upi_id2` / `qr_toggle`
