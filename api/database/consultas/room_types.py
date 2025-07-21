def getAllRoomTypes(pool):
    """Obtener todos los tipos de habitación"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM room_types ORDER BY name")
    room_types = cursor.fetchall()
    cursor.close()
    db.close()
    return room_types

def getRoomTypeById(pool, room_type_id):
    """Obtener un tipo por ID"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM room_types WHERE room_type_id = %s", (room_type_id,))
    room_type = cursor.fetchone()
    cursor.close()
    db.close()
    return room_type

def searchRoomTypesByCriteria(pool, capacity=None, max_price=None):
    """Buscar tipos por capacidad/precio"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    query = "SELECT * FROM room_types WHERE 1=1"
    params = []
    
    if capacity is not None:
        query += " AND capacity >= %s"
        params.append(capacity)
    if max_price is not None:
        query += " AND base_price <= %s"
        params.append(max_price)
    
    query += " ORDER BY base_price"
    cursor.execute(query, tuple(params))
    room_types = cursor.fetchall()
    cursor.close()
    db.close()
    return room_types

def insertRoomType(pool, name, description, base_price, capacity, amenities=None):
    """Insertar un nuevo tipo"""
    db = pool.get_connection()
    cursor = db.cursor()
    cursor.execute(
        "INSERT INTO room_types (room_type_id, name, description, base_price, capacity, amenities) VALUES (%s, %s, %s, %s, %s, %s)",
        (None, name, description, base_price, capacity, amenities)
    )
    db.commit()
    room_type_id = cursor.lastrowid
    cursor.close()
    db.close()
    return room_type_id

def updateRoomType(pool, room_type_id, name=None, description=None, base_price=None, capacity=None, amenities=None):
    """Actualizar información de tipo (precio, descripción)"""
    db = pool.get_connection()
    cursor = db.cursor()
    fields = []
    values = []
    
    if name is not None:
        fields.append("name = %s")
        values.append(name)
    if description is not None:
        fields.append("description = %s")
        values.append(description)
    if base_price is not None:
        fields.append("base_price = %s")
        values.append(base_price)
    if capacity is not None:
        fields.append("capacity = %s")
        values.append(capacity)
    if amenities is not None:
        fields.append("amenities = %s")
        values.append(amenities)
    
    if fields:
        query = f"UPDATE room_types SET {', '.join(fields)} WHERE room_type_id = %s"
        values.append(room_type_id)
        cursor.execute(query, tuple(values))
        db.commit()
    
    cursor.close()
    db.close()

def deleteRoomType(pool, room_type_id):
    """Eliminar un tipo (solo si no hay habitaciones asociadas)"""
    db = pool.get_connection()
    cursor = db.cursor()
    try:
        cursor.execute("DELETE FROM room_types WHERE room_type_id = %s AND NOT EXISTS (SELECT 1 FROM rooms WHERE room_type_id = %s)", 
                       (room_type_id, room_type_id))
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