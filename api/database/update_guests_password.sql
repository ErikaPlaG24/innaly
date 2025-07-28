-- Agregar columna password a la tabla guests
ALTER TABLE guests ADD COLUMN password VARCHAR(255);

-- Actualizar guests existentes con passwords de prueba
UPDATE guests SET password = 'guestpass' WHERE email = 'david@guest.com';
UPDATE guests SET password = 'guestpass' WHERE email = 'eva@guest.com';

-- Agregar un guest adicional con password para pruebas
INSERT INTO guests (guest_id, first_name, last_name, email, phone, password, birthdate, address)
VALUES
('testguest-test-test-test-testguesttest', 'Test', 'Guest', 'test@guest.com', '555-1003', 'testpass', '1985-05-05', 'Test Address');
