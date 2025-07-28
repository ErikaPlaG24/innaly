def getOccupancyReport(pool, start_date, end_date):
    """
    Get occupancy report data between two dates.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    
    # Obtener total de habitaciones
    cursor.execute("SELECT COUNT(*) as total_rooms FROM rooms WHERE status = 'available'")
    total_rooms = cursor.fetchone()['total_rooms']
    
    # Obtener reservas en el rango de fechas
    query = """
    SELECT 
        DATE(check_in) as date,
        COUNT(DISTINCT room_id) as occupied_rooms
    FROM bookings 
    WHERE check_in <= %s 
    AND check_out >= %s
    AND status IN ('confirmed', 'completed')
    GROUP BY DATE(check_in)
    ORDER BY date
    """
    cursor.execute(query, (end_date, start_date))
    occupancy_data = cursor.fetchall()
    
    cursor.close()
    db.close()
    
    return {
        "total_rooms": total_rooms,
        "occupancy_data": occupancy_data
    }

def getRevenueReport(pool, start_date, end_date):
    """
    Get revenue report data between two dates.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    
    query = """
    SELECT 
        DATE(p.processed_at) as date,
        SUM(p.amount) as daily_revenue,
        COUNT(p.payment_id) as total_payments
    FROM payments p
    JOIN bookings b ON p.booking_id = b.booking_id
    WHERE DATE(p.processed_at) BETWEEN %s AND %s
    AND p.status = 'completed'
    GROUP BY DATE(p.processed_at)
    ORDER BY date
    """
    cursor.execute(query, (start_date, end_date))
    revenue_data = cursor.fetchall()
    
    # Obtener total de ingresos en el período
    cursor.execute("""
        SELECT SUM(amount) as total_revenue 
        FROM payments 
        WHERE DATE(processed_at) BETWEEN %s AND %s 
        AND status = 'completed'
    """, (start_date, end_date))
    
    total_revenue = cursor.fetchone()['total_revenue'] or 0
    
    cursor.close()
    db.close()
    
    return {
        "total_revenue": float(total_revenue),
        "revenue_data": revenue_data
    }

def getBookingsReport(pool, start_date, end_date):
    """
    Get bookings report data between two dates.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    
    query = """
    SELECT 
        DATE(created_at) as date,
        COUNT(*) as daily_bookings,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) as confirmed_bookings,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_bookings
    FROM bookings 
    WHERE DATE(created_at) BETWEEN %s AND %s
    GROUP BY DATE(created_at)
    ORDER BY date
    """
    cursor.execute(query, (start_date, end_date))
    bookings_data = cursor.fetchall()
    
    # Obtener estadísticas generales
    cursor.execute("""
        SELECT 
            COUNT(*) as total_bookings,
            SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) as total_confirmed,
            SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as total_cancelled
        FROM bookings 
        WHERE DATE(created_at) BETWEEN %s AND %s
    """, (start_date, end_date))
    
    stats = cursor.fetchone()
    
    cursor.close()
    db.close()
    
    return {
        "bookings_data": bookings_data,
        "total_bookings": stats['total_bookings'],
        "total_confirmed": stats['total_confirmed'],
        "total_cancelled": stats['total_cancelled']
    }

def getRoomsReport(pool):
    """
    Get rooms report data by type and status.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    
    # Obtener habitaciones por tipo
    query = """
    SELECT 
        rt.name,
        COUNT(r.room_id) as total_rooms,
        SUM(CASE WHEN r.status = 'available' THEN 1 ELSE 0 END) as available_rooms,
        SUM(CASE WHEN r.status = 'occupied' THEN 1 ELSE 0 END) as occupied_rooms,
        SUM(CASE WHEN r.status = 'cleaning' THEN 1 ELSE 0 END) as cleaning_rooms,
        SUM(CASE WHEN r.status = 'maintenance' THEN 1 ELSE 0 END) as maintenance_rooms
    FROM rooms r
    JOIN room_types rt ON r.room_type_id = rt.room_type_id
    GROUP BY rt.name, rt.room_type_id
    ORDER BY rt.name
    """
    cursor.execute(query)
    rooms_by_type = cursor.fetchall()
    
    # Obtener estadísticas generales
    cursor.execute("""
        SELECT 
            COUNT(*) as total_rooms,
            SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) as available_rooms,
            SUM(CASE WHEN status = 'occupied' THEN 1 ELSE 0 END) as occupied_rooms,
            SUM(CASE WHEN status = 'cleaning' THEN 1 ELSE 0 END) as cleaning_rooms,
            SUM(CASE WHEN status = 'maintenance' THEN 1 ELSE 0 END) as maintenance_rooms
        FROM rooms
    """)
    
    general_stats = cursor.fetchone()
    
    cursor.close()
    db.close()
    
    return {
        "rooms_by_type": rooms_by_type,
        "general_stats": general_stats
    }
