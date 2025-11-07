-- Créer les bases
CREATE DATABASE IF NOT EXISTS users_db;
CREATE DATABASE IF NOT EXISTS products_db;

-- Utiliser la base users_db
USE users_db;

-- Table users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE
);

-- Insérer des utilisateurs
INSERT INTO users (name, email) VALUES 
('Alice','alice@example.com'),
('Bob','bob@example.com');

-- Utiliser la base products_db
USE products_db;

-- Table products
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    price DECIMAL(10,2) NOT NULL
);

-- Insérer des produits
INSERT INTO products (name, price) VALUES 
('Tasse',5.50),
('Stylo',1.20);

