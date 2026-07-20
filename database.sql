-- ============================================================
-- database.sql — Portfolio Database Setup
-- Dawit Tesfaye | IT Graduate Portfolio
--
-- Run this file once to prepare the database.
-- Usage (MySQL CLI):
--   mysql -u root -p < database.sql
-- Or paste into phpMyAdmin's SQL tab.
-- ============================================================


-- ============================================================
-- 1. CREATE DATABASE
-- ============================================================
CREATE DATABASE IF NOT EXISTS `portfolio_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `portfolio_db`;


-- ============================================================
-- 2. CONTACT MESSAGES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id`         INT          UNSIGNED NOT NULL AUTO_INCREMENT,
  `name`       VARCHAR(100) NOT NULL,
  `email`      VARCHAR(254) NOT NULL,
  `subject`    VARCHAR(150) NOT NULL DEFAULT '(no subject)',
  `message`    TEXT         NOT NULL,
  `ip_address` VARCHAR(45)  NOT NULL DEFAULT '',   -- supports IPv6
  `is_read`    TINYINT(1)   NOT NULL DEFAULT 0,    -- 0 = unread, 1 = read
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),
  INDEX `idx_email`      (`email`),
  INDEX `idx_created_at` (`created_at`),
  INDEX `idx_is_read`    (`is_read`)

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Stores contact form submissions from the portfolio website';


-- ============================================================
-- 3. VERIFY STRUCTURE
-- ============================================================
DESCRIBE `contact_messages`;


-- ============================================================
-- 4. SAMPLE DATA  (optional — remove before going live)
-- ============================================================
INSERT INTO `contact_messages`
  (`name`, `email`, `subject`, `message`, `ip_address`, `is_read`)
VALUES
  (
    'Abebe Girma',
    'abebe@example.com',
    'Project Collaboration',
    'Hi Dawit! I came across your portfolio and I would love to discuss a potential web project collaboration. Please get back to me when you get a chance.',
    '127.0.0.1',
    0
  ),
  (
    'Tigist Haile',
    'tigist@example.com',
    'Job Opportunity',
    'Hello, we are a software company based in Addis Ababa and we are looking for a junior full-stack developer. Your profile looks like a great fit!',
    '127.0.0.1',
    1
  );


-- ============================================================
-- 5. USEFUL ADMIN QUERIES
-- ============================================================

-- View all messages (newest first)
-- SELECT * FROM `contact_messages` ORDER BY `created_at` DESC;

-- Count unread messages
-- SELECT COUNT(*) AS unread_count FROM `contact_messages` WHERE `is_read` = 0;

-- Mark a message as read
-- UPDATE `contact_messages` SET `is_read` = 1 WHERE `id` = 1;

-- Mark all messages as read
-- UPDATE `contact_messages` SET `is_read` = 1;

-- Delete a specific message
-- DELETE FROM `contact_messages` WHERE `id` = 1;

-- Search messages by email
-- SELECT * FROM `contact_messages` WHERE `email` LIKE '%@example.com';
