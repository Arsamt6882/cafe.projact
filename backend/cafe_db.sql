-- ===================================================
-- اسکریپت ایجاد پایگاه داده کافه
-- MySQL 8.0+
-- ===================================================

CREATE DATABASE IF NOT EXISTS cafe_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE cafe_db;

-- کاربر اختصاصی (اختیاری)
-- CREATE USER 'cafe_user'@'localhost' IDENTIFIED BY 'cafe_password';
-- GRANT ALL PRIVILEGES ON cafe_db.* TO 'cafe_user'@'localhost';
-- FLUSH PRIVILEGES;

-- جداول توسط Django Migrations ساخته می‌شوند
-- پس از اجرای این فایل، دستور زیر را اجرا کنید:
-- python manage.py migrate
