-- Agregar columna password a la tabla guests si no existe
ALTER TABLE guests ADD COLUMN IF NOT EXISTS password VARCHAR(255);

-- Actualizar guests existentes con passwords de prueba
UPDATE guests SET password = 'guestpass' WHERE password IS NULL;

-- Hacer la columna NOT NULL después de actualizar los registros existentes
ALTER TABLE guests MODIFY COLUMN password VARCHAR(255) NOT NULL;
