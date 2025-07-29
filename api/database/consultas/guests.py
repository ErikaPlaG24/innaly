def getAllGuests(pool):
    """Obtener todos los huéspedes"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM guests ORDER BY last_name, first_name")
    guests = cursor.fetchall()
    cursor.close()
    db.close()
    return guests

def getGuestById(pool, guest_id):
    """Obtener un huésped por ID"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM guests WHERE guest_id = %s", (guest_id,))
    guest = cursor.fetchone()
    cursor.close()
    db.close()
    return guest

def getGuestByEmail(pool, email):
    """Obtener un huésped por email"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM guests WHERE email = %s", (email,))
    guest = cursor.fetchone()
    cursor.close()
    db.close()
    return guest

def searchGuestsByName(pool, name):
    """Buscar huéspedes por nombre/apellido"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute(
        "SELECT * FROM guests WHERE first_name LIKE %s OR last_name LIKE %s ORDER BY last_name, first_name",
        (f"%{name}%", f"%{name}%")
    )
    guests = cursor.fetchall()
    cursor.close()
    db.close()
    return guests

def searchGuestsByContact(pool, contact):
    """Buscar huéspedes por email/teléfono"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute(
        "SELECT * FROM guests WHERE email LIKE %s OR phone LIKE %s ORDER BY last_name, first_name",
        (f"%{contact}%", f"%{contact}%")
    )
    guests = cursor.fetchall()
    cursor.close()
    db.close()
    return guests

def insertGuest(pool, first_name, last_name, email, phone, password, birthdate=None, address=None):
    """Insertar un nuevo huésped con password"""
    db = pool.get_connection()
    cursor = db.cursor()
    import uuid
    guest_id = str(uuid.uuid4())
    cursor.execute(
        "INSERT INTO guests (guest_id, first_name, last_name, email, phone, password, birthdate, address) VALUES (%s, %s, %s, %s, %s, %s, %s, %s)",
        (guest_id, first_name, last_name, email, phone, password, birthdate, address)
    )
    db.commit()
    cursor.close()
    db.close()
    return guest_id

def updateGuest(pool, guest_id, first_name=None, last_name=None, email=None, phone=None, birthdate=None, address=None):
    """Actualizar información de huésped"""
    db = pool.get_connection()
    cursor = db.cursor()
    fields = []
    values = []
    
    if first_name is not None:
        fields.append("first_name = %s")
        values.append(first_name)
    if last_name is not None:
        fields.append("last_name = %s")
        values.append(last_name)
    if email is not None:
        fields.append("email = %s")
        values.append(email)
    if phone is not None:
        fields.append("phone = %s")
        values.append(phone)
    if birthdate is not None:
        fields.append("birthdate = %s")
        values.append(birthdate)
    if address is not None:
        fields.append("address = %s")
        values.append(address)
    
    if fields:
        query = f"UPDATE guests SET {', '.join(fields)} WHERE guest_id = %s"
        values.append(guest_id)
        cursor.execute(query, tuple(values))
        db.commit()
    
    cursor.close()
    db.close()

def deleteGuest(pool, guest_id):
    """Eliminar un huésped (con precaución por las reservas)"""
    db = pool.get_connection()
    cursor = db.cursor()
    try:
        cursor.execute("DELETE FROM guests WHERE guest_id = %s", (guest_id,))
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