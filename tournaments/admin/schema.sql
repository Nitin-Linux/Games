-- GW Esports Admin — Database Schema
-- Analyzed from gwesports.com frontend (tournament cards, wallet, histories)

CREATE DATABASE IF NOT EXISTS gw_esports CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gw_esports;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    game_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    game_uid VARCHAR(20) DEFAULT NULL,
    deposit_balance DECIMAL(10,2) NOT NULL DEFAULT 0,
    winning_balance DECIMAL(10,2) NOT NULL DEFAULT 0,
    upi_id VARCHAR(100) DEFAULT NULL,
    banned TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bank_accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    holder_name VARCHAR(100) NOT NULL,
    bank_name VARCHAR(100) NOT NULL,
    account_number VARCHAR(30) NOT NULL,
    ifsc VARCHAR(15) NOT NULL,
    is_default TINYINT(1) NOT NULL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS upi_accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    holder_name VARCHAR(100) NOT NULL,
    upi_id VARCHAR(100) NOT NULL,
    is_default TINYINT(1) NOT NULL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tournaments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id VARCHAR(30) NOT NULL,
    name VARCHAR(150) NOT NULL,
    details VARCHAR(255) DEFAULT 'Free Fire Match',
    image VARCHAR(255) DEFAULT NULL,
    prize_pool DECIMAL(10,2) NOT NULL DEFAULT 0,
    per_kill DECIMAL(10,2) NOT NULL DEFAULT 0,
    entry_fee DECIMAL(10,2) NOT NULL DEFAULT 0,
    min_level INT NOT NULL DEFAULT 1,
    max_level INT NOT NULL DEFAULT 80,
    total_slots INT NOT NULL DEFAULT 48,
    joined_count INT NOT NULL DEFAULT 0,
    match_date DATE DEFAULT NULL,
    match_time VARCHAR(20) DEFAULT NULL,
    room_id VARCHAR(50) DEFAULT NULL,
    room_pass VARCHAR(50) DEFAULT NULL,
    status ENUM('upcoming','live','completed') NOT NULL DEFAULT 'upcoming',
    prize_distributed TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_cat (category_id),
    INDEX idx_status (status)
);

CREATE TABLE IF NOT EXISTS joins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tournament_id INT NOT NULL,
    user_id INT NOT NULL,
    entry_fee DECIMAL(10,2) NOT NULL DEFAULT 0,
    status ENUM('joined','completed') NOT NULL DEFAULT 'joined',
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_join (tournament_id, user_id),
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS deposits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    txn_id VARCHAR(60) NOT NULL,
    method VARCHAR(50) NOT NULL DEFAULT 'Payment Gateway',
    status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS withdrawals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    method ENUM('bank','upi') NOT NULL DEFAULT 'upi',
    destination VARCHAR(150) NOT NULL,
    status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS settings (
    skey VARCHAR(50) PRIMARY KEY,
    svalue VARCHAR(255) NOT NULL
);

-- Default settings (deposit page inhi ko padhta hai)
INSERT INTO settings (skey, svalue) VALUES
    ('upi_id', 'gwsarkarr@ybl'),
    ('upi_id2', ''),
    ('qr_toggle', '1')
ON DUPLICATE KEY UPDATE svalue = svalue;

-- Admin account (frontend hardcoded creds ke saath match)
INSERT INTO users (game_name, email, password_hash, game_uid, deposit_balance, winning_balance)
VALUES ('GW Sarkar', 'gwsarkarr@gwesports.in', '$2y$10$REPLACE_WITH_PASSWORD_HASH', '0000000001', 0, 0);
