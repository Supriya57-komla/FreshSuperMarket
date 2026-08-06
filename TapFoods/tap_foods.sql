-- SQL script to initialize the tap_foods database schema
DROP DATABASE IF EXISTS `tap_foods`;
CREATE DATABASE `tap_foods`;
USE `tap_foods`;

-- Table structure for table `user`
CREATE TABLE IF NOT EXISTS `user` (
    `user_id` INT AUTO_INCREMENT PRIMARY KEY,
    `username` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL UNIQUE,
    `password` VARCHAR(100) NOT NULL,
    `address` TEXT,
    `role` ENUM('admin', 'user', 'deliveryagent', 'delivery agent', 'delivery_agent', 'restaurant_admin', 'customer') NOT NULL,
    `created_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `last_login_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table structure for table `restaurant`
CREATE TABLE IF NOT EXISTS `restaurant` (
    `restaurant_id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `cuisine_type` VARCHAR(100),
    `delivery_time` INT COMMENT 'Estimated delivery time in minutes',
    `address` TEXT,
    `admin_id` INT,
    `rating` DECIMAL(3,2),
    `is_active` BOOLEAN DEFAULT TRUE,
    `image_path` VARCHAR(255),
    FOREIGN KEY (`admin_id`) REFERENCES `user` (`user_id`) ON DELETE SET NULL
);

-- Table structure for table `menu`
CREATE TABLE IF NOT EXISTS `menu` (
    `menu_id` INT AUTO_INCREMENT PRIMARY KEY,
    `restaurant_id` INT NOT NULL,
    `item_name` VARCHAR(100) NOT NULL,
    `description` TEXT,
    `price` DECIMAL(10,2) NOT NULL,
    `is_available` BOOLEAN DEFAULT TRUE,
    `image_path` VARCHAR(255),
    FOREIGN KEY (`restaurant_id`) REFERENCES `restaurant` (`restaurant_id`) ON DELETE CASCADE
);

-- Table structure for table `orders`
CREATE TABLE IF NOT EXISTS `orders` (
    `order_id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `restaurant_id` INT NOT NULL,
    `order_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `total_amount` DECIMAL(10,2) NOT NULL,
    `status` VARCHAR(50) NOT NULL DEFAULT 'Pending',
    `payment_mode` VARCHAR(50) NOT NULL,
    FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
    FOREIGN KEY (`restaurant_id`) REFERENCES `restaurant` (`restaurant_id`) ON DELETE CASCADE
);

-- Table structure for table `order_item`
CREATE TABLE IF NOT EXISTS `order_item` (
    `order_item_id` INT AUTO_INCREMENT PRIMARY KEY,
    `order_id` INT NOT NULL,
    `menu_id` INT NOT NULL,
    `quantity` INT NOT NULL,
    `item_total` DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE,
    FOREIGN KEY (`menu_id`) REFERENCES `menu` (`menu_id`) ON DELETE CASCADE
);

-- Table structure for table `cart_item`
CREATE TABLE IF NOT EXISTS `cart_item` (
    `cart_item_id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `menu_id` INT NOT NULL,
    `quantity` INT NOT NULL,
    FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
    FOREIGN KEY (`menu_id`) REFERENCES `menu` (`menu_id`) ON DELETE CASCADE
);

-- Compatibility views matching the ERD schema
CREATE OR REPLACE VIEW `ordertable` AS SELECT * FROM `orders`;
CREATE OR REPLACE VIEW `orderitems` AS SELECT * FROM `order_item`;
CREATE OR REPLACE VIEW `orderitem` AS SELECT * FROM `order_item`;
