def getAllPayments(pool):
    """Obtener todos los pagos"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM payments ORDER BY processed_at DESC")
    payments = cursor.fetchall()
    cursor.close()
    db.close()
    return payments

def getPaymentsByBooking(pool, booking_id):
    """Obtener pagos por reserva"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM payments WHERE booking_id = %s ORDER BY processed_at DESC", (booking_id,))
    payments = cursor.fetchall()
    cursor.close()
    db.close()
    return payments

def searchPaymentsByMethod(pool, method):
    """Buscar pagos por método (tarjeta, efectivo, etc.)"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM payments WHERE method = %s ORDER BY processed_at DESC", (method,))
    payments = cursor.fetchall()
    cursor.close()
    db.close()
    return payments

def searchPaymentsByStatus(pool, status):
    """Buscar pagos por estado (completado, fallido, etc.)"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM payments WHERE status = %s ORDER BY processed_at DESC", (status,))
    payments = cursor.fetchall()
    cursor.close()
    db.close()
    return payments

def searchPaymentsByAmountRange(pool, min_amount=None, max_amount=None):
    """Buscar pagos por rango de montos"""
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    query = "SELECT * FROM payments WHERE 1=1"
    params = []
    
    if min_amount is not None:
        query += " AND amount >= %s"
        params.append(min_amount)
    if max_amount is not None:
        query += " AND amount <= %s"
        params.append(max_amount)
    
    query += " ORDER BY processed_at DESC"
    cursor.execute(query, tuple(params))
    payments = cursor.fetchall()
    cursor.close()
    db.close()
    return payments

def insertPayment(pool, booking_id, method, status, amount, details=None, transaction_id=None):
    """Insertar un nuevo pago"""
    db = pool.get_connection()
    cursor = db.cursor()
    import uuid
    payment_id = str(uuid.uuid4())
    # Ensure details and transaction_id are not None if column doesn't accept NULL
    cursor.execute(
        """INSERT INTO payments 
        (payment_id, booking_id, method, status, amount, details, transaction_id) 
        VALUES (%s, %s, %s, %s, %s, %s, %s)""",
        (
            payment_id,
            booking_id,
            method,
            status,
            amount,
            details if details is not None else "",
            transaction_id if transaction_id is not None else "",
        )
    )
    db.commit()
    cursor.close()
    db.close()
    return payment_id

def updatePaymentStatus(pool, payment_id, status):
    """Actualizar estado de pago"""
    db = pool.get_connection()
    cursor = db.cursor()
    cursor.execute(
        "UPDATE payments SET status = %s WHERE payment_id = %s",
        (status, payment_id)
    )
    db.commit()
    cursor.close()
    db.close()

def deletePayment(pool, payment_id):
    """Eliminar un pago (solo para corrección de errores)"""
    db = pool.get_connection()
    cursor = db.cursor()
    cursor.execute("DELETE FROM payments WHERE payment_id = %s", (payment_id,))
    db.commit()
    affected_rows = cursor.rowcount
    cursor.close()
    db.close()
    return affected_rows > 0

def updatePayment(pool, payment_id, booking_id, method, status, amount, details=None, transaction_id=None):
    """Actualizar todos los campos de un pago"""
    db = pool.get_connection()
    cursor = db.cursor()
    cursor.execute(
        """UPDATE payments SET
            booking_id = %s,
            method = %s,
            status = %s,
            amount = %s,
            details = %s,
            transaction_id = %s
        WHERE payment_id = %s""",
        (
            booking_id,
            method,
            status,
            amount,
            details if details is not None else "",
            transaction_id if transaction_id is not None else "",
            payment_id
        )
    )
    db.commit()
    cursor.close()
    db.close()