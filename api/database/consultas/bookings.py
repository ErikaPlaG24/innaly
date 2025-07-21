def getAllBookings(pool):
    """Obtener todas las reservas"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM bookings ORDER BY check_in DESC")
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

def getBookingById(pool, booking_id):
    """Obtener una reserva por ID"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM bookings WHERE booking_id = %s", (booking_id,))
    booking = cursor.fetchone()
    cursor.close()
    db.close()
    return booking

def searchBookingsByGuest(pool, guest_id):
    """Buscar reservas por huésped"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM bookings WHERE guest_id = %s ORDER BY check_in DESC", (guest_id,))
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

def searchBookingsByDates(pool, start_date, end_date=None):
    """Buscar reservas por fechas (llegada/salida)"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    if end_date:
        cursor.execute("SELECT * FROM bookings WHERE check_in BETWEEN %s AND %s OR check_out BETWEEN %s AND %s ORDER BY check_in",
                      (start_date, end_date, start_date, end_date))
    else:
        cursor.execute("SELECT * FROM bookings WHERE check_in = %s ORDER BY check_in", (start_date,))
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

def searchBookingsByStatus(pool, status):
    """Buscar reservas por estado (confirmada, pendiente, etc.)"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM bookings WHERE status = %s ORDER BY check_in", (status,))
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

def searchBookingsByRoom(pool, room_id):
    """Buscar reservas por habitación"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM bookings WHERE room_id = %s ORDER BY check_in DESC", (room_id,))
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

def getActiveBookings(pool, start_date, end_date):
    """Buscar reservas activas en un rango de fechas"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT * FROM bookings 
        WHERE (check_in <= %s AND check_out >= %s) 
        OR (check_in BETWEEN %s AND %s) 
        OR (check_out BETWEEN %s AND %s)
        ORDER BY check_in
    """, (end_date, start_date, start_date, end_date, start_date, end_date))
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

def insertBooking(pool, guest_id, room_id, source, status, check_in, check_out, adults=1, children=0, special_requests=None):
    """Insertar una nueva reserva"""
    db = pool.get_connection()
    cursor = db.cursor()
    import uuid
    booking_id = str(uuid.uuid4())
    cursor.execute(
        """INSERT INTO bookings 
        (booking_id, guest_id, room_id, source, status, check_in, check_out, adults, children, special_requests) 
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)""",
        (booking_id, guest_id, room_id, source, status, check_in, check_out, adults, children, special_requests)
    )
    db.commit()
    cursor.close()
    db.close()
    return booking_id

def updateBookingStatus(pool, booking_id, status):
    """Actualizar estado de reserva"""
    db = pool.get_connection()
    cursor = db.cursor()
    cursor.execute(
        "UPDATE bookings SET status = %s, updated_at = CURRENT_TIMESTAMP WHERE booking_id = %s",
        (status, booking_id)
    )
    db.commit()
    cursor.close()
    db.close()

def updateBookingDates(pool, booking_id, check_in, check_out):
    """Modificar fechas de reserva"""
    db = pool.get_connection()
    cursor = db.cursor()
    cursor.execute(
        "UPDATE bookings SET check_in = %s, check_out = %s, updated_at = CURRENT_TIMESTAMP WHERE booking_id = %s",
        (check_in, check_out, booking_id)
    )
    db.commit()
    cursor.close()
    db.close()

def cancelBooking(pool, booking_id):
    """Cancelar una reserva"""
    db = pool.get_connection()
    cursor = db.cursor()
    cursor.execute(
        "UPDATE bookings SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP WHERE booking_id = %s",
        (booking_id,)
    )
    db.commit()
    cursor.close()
    db.close()

def deleteBooking(pool, booking_id):
    """Eliminar una reserva (histórico)"""
    db = pool.get_connection()
    cursor = db.cursor()
    cursor.execute("DELETE FROM bookings WHERE booking_id = %s", (booking_id,))
    db.commit()
    affected_rows = cursor.rowcount
    cursor.close()
    db.close()
    return affected_rows > 0