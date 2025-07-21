def getAllRooms(pool):
    """Obtener todas las habitaciones"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM rooms ORDER BY room_number")
    rooms = cursor.fetchall()
    cursor.close()
    db.close()
    return rooms

def getRoomByIdOrNumber(pool, identifier):
    """Obtener una habitación por ID/número"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    # Si el identificador parece un UUID (36 chars con guiones), buscar por room_id
    if isinstance(identifier, str) and len(identifier) == 36 and '-' in identifier:
        cursor.execute("SELECT * FROM rooms WHERE room_id = %s", (identifier,))
    else:
        cursor.execute("SELECT * FROM rooms WHERE room_number = %s", (identifier,))
    room = cursor.fetchone()
    cursor.close()
    db.close()
    return room

def searchRoomsByFloor(pool, floor):
    """Buscar habitaciones por piso"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM rooms WHERE floor = %s ORDER BY room_number", (floor,))
    rooms = cursor.fetchall()
    cursor.close()
    db.close()
    return rooms

def searchRoomsByType(pool, room_type_id):
    """Buscar habitaciones por tipo"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM rooms WHERE room_type_id = %s ORDER BY room_number", (room_type_id,))
    rooms = cursor.fetchall()
    cursor.close()
    db.close()
    return rooms

def searchRoomsByStatus(pool, status):
    """Buscar habitaciones por estado (disponible, ocupada, etc.)"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM rooms WHERE status = %s ORDER BY room_number", (status,))
    rooms = cursor.fetchall()
    cursor.close()
    db.close()
    return rooms

def roomNumberExists(pool, room_number, exclude_room_id=None):
    """Verifica si el room_number ya existe (opcionalmente excluyendo un room_id)."""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    if exclude_room_id:
        cursor.execute("SELECT room_id FROM rooms WHERE room_number = %s AND room_id != %s", (room_number, exclude_room_id))
    else:
        cursor.execute("SELECT room_id FROM rooms WHERE room_number = %s", (room_number,))
    exists = cursor.fetchone() is not None
    cursor.close()
    db.close()
    return exists

def insertRoom(pool, room_type_id, room_number, floor, status='available'):
    """Insertar una nueva habitación"""
    if roomNumberExists(pool, room_number):
        raise ValueError("Room number already exists")
    db = pool.get_connection()
    cursor = db.cursor()
    import uuid
    room_id = str(uuid.uuid4())
    cursor.execute(
        "INSERT INTO rooms (room_id, room_type_id, room_number, floor, status) VALUES (%s, %s, %s, %s, %s)",
        (room_id, room_type_id, room_number, floor, status)
    )
    db.commit()
    cursor.close()
    db.close()
    return room_id

def updateRoom(pool, room_id, room_type_id=None, room_number=None, floor=None, status=None):
    """Actualizar información de habitación (estado, etc.)"""
    if room_number is not None and roomNumberExists(pool, room_number, exclude_room_id=room_id):
        raise ValueError("Room number already exists")
    db = pool.get_connection()
    cursor = db.cursor()
    fields = []
    values = []
    if room_type_id is not None:
        fields.append("room_type_id = %s")
        values.append(room_type_id)
    if room_number is not None:
        fields.append("room_number = %s")
        values.append(room_number)
    if floor is not None:
        fields.append("floor = %s")
        values.append(floor)
    if status is not None:
        fields.append("status = %s")
        values.append(status)
    if fields:
        query = f"UPDATE rooms SET {', '.join(fields)} WHERE room_id = %s"
        values.append(room_id)
        cursor.execute(query, tuple(values))
        db.commit()
    cursor.close()
    db.close()

def deleteRoom(pool, room_id):
    """Eliminar una habitación (solo si no tiene reservas)"""
    db = pool.get_connection()
    cursor = db.cursor()
    try:
        cursor.execute("DELETE FROM rooms WHERE room_id = %s AND NOT EXISTS (SELECT 1 FROM bookings WHERE room_id = %s)", 
                       (room_id, room_id))
        db.commit()
        affected_rows = cursor.rowcount
        cursor.close()
        db.close()
        return affected_rows > 0
    except:
        db.rollback()
        cursor.close()
        db.close()
        return False