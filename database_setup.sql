-- Script para crear la base de datos y las tablas para Nido Textil

-- 1. Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS nido_textil_db;
USE nido_textil_db;

-- 2. Crear la tabla de Usuarios (Users)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- Recuerda hashear las contraseñas en la aplicación real
    role VARCHAR(50) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Crear la tabla de Clientes (Clients)
CREATE TABLE IF NOT EXISTS clients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. Crear la tabla de Productos (Products)
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100),
    image VARCHAR(255),
    stock INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 5. Insertar datos de ejemplo (Opcional)
-- Descomenta las siguientes líneas si quieres agregar datos de prueba

-- INSERT INTO users (username, password, role) VALUES ('admin', 'admin123', 'admin');
-- INSERT INTO clients (name, email, phone, address) VALUES ('Juan Perez', 'juan@example.com', '555-1234', 'Calle Falsa 123');
-- INSERT INTO products (name, description, price, category, stock) VALUES ('Bufanda de Lana', 'Bufanda hecha a mano 100% lana', 45.00, 'Accesorios', 10);
