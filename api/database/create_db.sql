CREATE DATABASE IF NOT EXISTS innaly;
USE innaly;

-- Tabla de roles básicos
CREATE TABLE roles (
    role_id TINYINT PRIMARY KEY,
    role_name VARCHAR(20) NOT NULL UNIQUE
);

-- Tabla de usuarios
CREATE TABLE users (
    user_id CHAR(36) PRIMARY KEY,
    role_id TINYINT NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    username VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(role_id)
);

-- Tabla de archivos/imágenes
CREATE TABLE files (
    file_id CHAR(36) PRIMARY KEY,
    file_url VARCHAR(255) NOT NULL,
    file_type ENUM('profile_image', 'room_image', 'document') NOT NULL,
    entity_type ENUM('user', 'guest', 'room') NOT NULL,
    entity_id CHAR(36) NOT NULL, -- ID del usuario, huésped o habitación
    is_primary BOOLEAN DEFAULT FALSE,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de huéspedes
CREATE TABLE guests (
    guest_id CHAR(36) PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    birthdate DATE,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de tipos de habitación
CREATE TABLE room_types (
    room_type_id TINYINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    base_price DECIMAL(10,2) NOT NULL,
    capacity TINYINT NOT NULL,
    amenities TEXT
);

-- Tabla de habitaciones
CREATE TABLE rooms (
    room_id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    room_type_id TINYINT NOT NULL,
    room_number VARCHAR(10) UNIQUE NOT NULL,
    floor TINYINT NOT NULL,
    status ENUM('available','occupied','maintenance','cleaning') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_type_id) REFERENCES room_types(room_type_id)
);

-- Tabla de reservas
CREATE TABLE bookings (
    booking_id CHAR(36) PRIMARY KEY,
    guest_id CHAR(36) NOT NULL,
    room_id CHAR(36) NOT NULL,
    source ENUM('website','reception','mobile') NOT NULL,
    status ENUM('pending','confirmed','cancelled','completed','no_show') NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    adults TINYINT NOT NULL DEFAULT 1,
    children TINYINT DEFAULT 0,
    special_requests TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (guest_id) REFERENCES guests(guest_id),
    FOREIGN KEY (room_id) REFERENCES rooms(room_id),
    CHECK (check_out > check_in)
);

-- Tabla de pagos
CREATE TABLE payments (
    payment_id CHAR(36) PRIMARY KEY,
    booking_id CHAR(36) NOT NULL,
    method ENUM('credit_card','debit_card','paypal','transfer','cash') NOT NULL,
    status ENUM('pending','completed','refunded','failed') NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    details TEXT,
    transaction_id VARCHAR(100),
    processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id)
);

-- Índices esenciales
CREATE INDEX idx_files_entity ON files(entity_type, entity_id);
CREATE INDEX idx_guests_search ON guests(last_name, first_name, email);
CREATE INDEX idx_rooms_search ON rooms(room_number, status);
CREATE INDEX idx_bookings_dates ON bookings(check_in, check_out, status);
CREATE INDEX idx_bookings_guest ON bookings(guest_id);
CREATE INDEX idx_payments_booking ON payments(booking_id);


-- Insertar roles básicos
INSERT INTO roles (role_id, role_name) VALUES 
(0, 'admin'), (1, 'receptionist');