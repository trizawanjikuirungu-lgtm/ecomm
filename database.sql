CREATE DATABASE IF NOT EXISTS ecomm_db CHARACTER SET utf8mb4;
CREATE USER IF NOT EXISTS 'ecomm'@'localhost' IDENTIFIED BY 'ecomm123';
GRANT ALL PRIVILEGES ON ecomm_db.* TO 'ecomm'@'localhost';
GRANT ALL PRIVILEGES ON test_ecomm_db.* TO 'ecomm'@'localhost';
