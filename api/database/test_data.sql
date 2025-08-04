-- Inserts para pruebas

-- Roles
INSERT INTO roles (role_id, role_name) VALUES (2, 'manager');

-- Usuarios
INSERT INTO users (user_id, role_id, first_name, last_name, email, username, phone, password)
VALUES
('33333333-3333-3333-3333-333333333333', 0, 'Alice', 'Admin', 'alice@innaly.com', 'alice', '555-0001', 'pass1'),
('44444444-4444-4444-4444-444444444444', 1, 'Bob', 'Reception', 'bob@innaly.com', 'bob', '555-0002', 'pass2'),
('55555555-5555-5555-5555-555555555555', 2, 'Carol', 'Manager', 'carol@innaly.com', 'carol', '555-0003', 'pass3');

-- Huéspedes (con password)
INSERT INTO guests (guest_id, first_name, last_name, email, phone, password, birthdate, address)
VALUES
('44444444-4444-4444-4444-444444444444', 'David', 'Smith', 'david@guest.com', '555-1001', 'guestpass', '1980-01-01', 'Calle 1, Ciudad'),
('55555555-5555-5555-5555-555555555555', 'Eva', 'Jones', 'eva@guest.com', '555-1002', 'guestpass', '1990-02-02', 'Calle 2, Ciudad'),
('66666666-6666-6666-6666-666666666667', 'Test', 'Guest', 'test@guest.com', '555-1003', 'testpass', '1985-05-05', 'Test Address');

-- Tipos de habitación
INSERT INTO room_types (room_type_id, name, description, base_price, capacity, amenities)
VALUES
(1, 'Individual', 'Habitación individual', 50.00, 1, 'wifi, tv'),
(2, 'Doble', 'Habitación doble', 80.00, 2, 'wifi, tv, minibar');

-- Habitaciones
INSERT INTO rooms (room_id, room_type_id, room_number, floor, status)
VALUES
('66666666-6666-6666-6666-666666666666', 1, '101', 1, 'available'),
('77777777-7777-7777-7777-777777777777', 2, '102', 1, 'available'),
('88888888-8888-8888-8888-888888888888', 1, '103', 1, 'available'),
('99999999-9999-9999-9999-999999999999', 2, '104', 1, 'available'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 2, '201', 2, 'maintenance');

-- Reservas
INSERT INTO bookings (booking_id, guest_id, room_id, source, status, check_in, check_out, adults, children)
VALUES
('99999999-9999-9999-9999-999999999999', '44444444-4444-4444-4444-444444444444', '66666666-6666-6666-6666-666666666666', 'website', 'confirmed', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 2 DAY), 1, 0),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '55555555-5555-5555-5555-555555555555', '77777777-7777-7777-7777-777777777777', 'reception', 'pending', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 3 DAY), 2, 1);

-- Pagos
INSERT INTO payments (payment_id, booking_id, method, status, amount, details, transaction_id)
VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '99999999-9999-9999-9999-999999999999', 'credit_card', 'completed', 100.00, 'Pago por reserva 1', 'TX1001'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'cash', 'pending', 80.00, 'Pago por reserva 2', 'TX1002');
