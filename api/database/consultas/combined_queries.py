# 1. Habitaciones con su tipo y disponibilidad actual
def getRoomsWithAvailabilityStatus(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT r.*, rt.name as room_type, rt.base_price, rt.capacity,
               CASE WHEN r.status = 'available' AND NOT EXISTS (
                   SELECT 1 FROM bookings b 
                   WHERE b.room_id = r.room_id 
                   AND b.status IN ('confirmed', 'pending')
               THEN 'available' ELSE 'occupied' END as real_time_status
        FROM rooms r
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        ORDER BY r.floor, r.room_number
    """)
    rooms = cursor.fetchall()
    cursor.close()
    db.close()
    return rooms

# 2. Reservas activas con detalles completos
def getActiveBookingsWithDetails(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT b.*, 
               g.first_name, g.last_name, g.email, g.phone,
               r.room_number, r.floor,
               rt.name as room_type, rt.base_price,
               (SELECT SUM(amount) FROM payments p WHERE p.booking_id = b.booking_id) as total_payments
        FROM bookings b
        JOIN guests g ON b.guest_id = g.guest_id
        JOIN rooms r ON b.room_id = r.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        WHERE b.status IN ('confirmed', 'pending')
        AND b.check_out >= CURDATE()
        ORDER BY b.check_in
    """)
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

# 3. Habitaciones disponibles por tipo y fecha
def getAvailableRoomsByTypeAndDate(pool, check_in, check_out):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT rt.*, COUNT(r.room_id) as available_count
        FROM room_types rt
        JOIN rooms r ON rt.room_type_id = r.room_type_id
        WHERE r.status = 'available'
        AND r.room_id NOT IN (
            SELECT b.room_id 
            FROM bookings b 
            WHERE b.status IN ('confirmed', 'pending')
            AND (
                (b.check_in <= %s AND b.check_out >= %s)
                OR (b.check_in BETWEEN %s AND %s)
                OR (b.check_out BETWEEN %s AND %s)
            )
        GROUP BY rt.room_type_id
        ORDER BY rt.base_price
    """, (check_out, check_in, check_in, check_out, check_in, check_out))
    room_types = cursor.fetchall()
    cursor.close()
    db.close()
    return room_types

# 4. Huéspedes con estadísticas de estancia
def getGuestsWithStayStatistics(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT g.*, 
               COUNT(b.booking_id) as total_bookings,
               SUM(DATEDIFF(b.check_out, b.check_in)) as total_nights,
               MAX(b.check_in) as last_visit
        FROM guests g
        LEFT JOIN bookings b ON g.guest_id = b.guest_id AND b.status IN ('completed', 'confirmed')
        GROUP BY g.guest_id
        ORDER BY total_nights DESC
    """)
    guests = cursor.fetchall()
    cursor.close()
    db.close()
    return guests

# 5. Ingresos por tipo de habitación y mes
def getRevenueByRoomTypeAndMonth(pool, year):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT rt.name as room_type,
               MONTH(b.check_in) as month,
               SUM(rt.base_price * DATEDIFF(b.check_out, b.check_in)) as revenue
        FROM bookings b
        JOIN rooms r ON b.room_id = r.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        WHERE YEAR(b.check_in) = %s
        AND b.status IN ('completed', 'confirmed')
        GROUP BY rt.name, MONTH(b.check_in)
        ORDER BY rt.name, month
    """, (year,))
    revenue = cursor.fetchall()
    cursor.close()
    db.close()
    return revenue

# 6. Ocupación diaria del hotel
def getDailyOccupancy(pool, start_date, end_date):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT calendar.date, 
               COUNT(b.booking_id) as occupied_rooms,
               (SELECT COUNT(*) FROM rooms) as total_rooms,
               ROUND((COUNT(b.booking_id) / (SELECT COUNT(*) FROM rooms) * 100, 2) as occupancy_rate
        FROM (
            SELECT DATE_ADD(%s, INTERVAL seq DAY) as date
            FROM (
                SELECT 0 as seq UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION
                SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9
            ) as seq
            WHERE DATE_ADD(%s, INTERVAL seq DAY) <= %s
        ) as calendar
        LEFT JOIN bookings b ON calendar.date BETWEEN b.check_in AND DATE_SUB(b.check_out, INTERVAL 1 DAY)
                            AND b.status IN ('confirmed', 'completed')
        GROUP BY calendar.date
        ORDER BY calendar.date
    """, (start_date, start_date, end_date))
    occupancy = cursor.fetchall()
    cursor.close()
    db.close()
    return occupancy

# 7. Check-ins y check-outs programados para hoy
def getTodaysCheckInsOuts(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT b.*, 
               g.first_name, g.last_name, g.phone,
               r.room_number,
               CASE 
                   WHEN b.check_in = CURDATE() THEN 'check-in'
                   WHEN b.check_out = CURDATE() THEN 'check-out'
               END as action_type
        FROM bookings b
        JOIN guests g ON b.guest_id = g.guest_id
        JOIN rooms r ON b.room_id = r.room_id
        WHERE (b.check_in = CURDATE() OR b.check_out = CURDATE())
        AND b.status = 'confirmed'
        ORDER BY CASE WHEN b.check_in = CURDATE() THEN 0 ELSE 1 END, b.check_in
    """)
    actions = cursor.fetchall()
    cursor.close()
    db.close()
    return actions

# 8. Habitaciones que requieren limpieza
def getRoomsNeedingCleaning(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT r.*, 
               g.first_name, g.last_name,
               b.check_out,
               TIMESTAMPDIFF(HOUR, b.check_out, NOW()) as hours_since_checkout
        FROM rooms r
        JOIN bookings b ON r.room_id = b.room_id
        JOIN guests g ON b.guest_id = g.guest_id
        WHERE r.status = 'occupied'
        AND b.check_out <= CURDATE()
        AND b.status = 'completed'
        ORDER BY b.check_out
    """)
    rooms = cursor.fetchall()
    cursor.close()
    db.close()
    return rooms

# 9. Historial completo de una habitación
def getRoomHistory(pool, room_id):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    
    # Información básica de la habitación
    cursor.execute("""
        SELECT r.*, rt.name as room_type, rt.base_price
        FROM rooms r
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        WHERE r.room_id = %s
    """, (room_id,))
    room = cursor.fetchone()
    
    if not room:
        return None
    
    # Reservas de la habitación
    cursor.execute("""
        SELECT b.*, g.first_name, g.last_name, g.email
        FROM bookings b
        JOIN guests g ON b.guest_id = g.guest_id
        WHERE b.room_id = %s
        ORDER BY b.check_in DESC
    """, (room_id,))
    bookings = cursor.fetchall()
    
    # Mantenimientos de la habitación
    cursor.execute("""
        SELECT * FROM room_maintenance
        WHERE room_id = %s
        ORDER BY start_date DESC
    """, (room_id,))
    maintenance = cursor.fetchall()
    
    cursor.close()
    db.close()
    
    return {
        'room': room,
        'bookings': bookings,
        'maintenance': maintenance
    } if room else None

# 10. Reservas con pagos pendientes
def getBookingsWithPendingPayments(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT b.*, 
               g.first_name, g.last_name,
               r.room_number,
               rt.base_price * DATEDIFF(b.check_out, b.check_in) as total_cost,
               COALESCE(SUM(p.amount), 0) as paid_amount,
               (rt.base_price * DATEDIFF(b.check_out, b.check_in)) - COALESCE(SUM(p.amount), 0) as pending_amount
        FROM bookings b
        JOIN guests g ON b.guest_id = g.guest_id
        JOIN rooms r ON b.room_id = r.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        LEFT JOIN payments p ON b.booking_id = p.booking_id AND p.status = 'completed'
        WHERE b.status IN ('confirmed', 'pending')
        GROUP BY b.booking_id
        HAVING pending_amount > 0
        ORDER BY b.check_in
    """)
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

# 11. Promedio de ocupación por día de la semana
def getAverageOccupancyByWeekday(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT 
            DAYNAME(check_in) as weekday,
            AVG(occupied) as avg_occupancy,
            COUNT(*) as sample_size
        FROM (
            SELECT 
                DATE(check_in) as check_in,
                COUNT(DISTINCT room_id) as occupied
            FROM bookings
            WHERE status IN ('confirmed', 'completed')
            GROUP BY DATE(check_in)
        ) as daily_occupancy
        GROUP BY WEEKDAY(check_in), DAYNAME(check_in)
        ORDER BY WEEKDAY(check_in)
    """)
    occupancy = cursor.fetchall()
    cursor.close()
    db.close()
    return occupancy

# 12. Huéspedes con próximas reservas
def getGuestsWithUpcomingBookings(pool, days=30):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT DISTINCT g.*, 
               MIN(b.check_in) as next_check_in,
               COUNT(b.booking_id) as upcoming_bookings
        FROM guests g
        JOIN bookings b ON g.guest_id = b.guest_id
        WHERE b.check_in BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL %s DAY)
        AND b.status = 'confirmed'
        GROUP BY g.guest_id
        ORDER BY next_check_in
    """, (days,))
    guests = cursor.fetchall()
    cursor.close()
    db.close()
    return guests

# 13. Estadísticas de cancelaciones
def getCancellationStatistics(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT 
            rt.name as room_type,
            COUNT(b.booking_id) as total_bookings,
            SUM(CASE WHEN b.status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_bookings,
            ROUND(SUM(CASE WHEN b.status = 'cancelled' THEN 1 ELSE 0 END) / COUNT(b.booking_id) * 100, 2) as cancellation_rate,
            GROUP_CONCAT(DISTINCT p.details SEPARATOR ' | ') as cancellation_reasons
        FROM bookings b
        JOIN rooms r ON b.room_id = r.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        LEFT JOIN payments p ON b.booking_id = p.booking_id AND p.status = 'refunded'
        GROUP BY rt.name
        HAVING cancelled_bookings > 0
        ORDER BY cancellation_rate DESC
    """)
    stats = cursor.fetchall()
    cursor.close()
    db.close()
    return stats

# 14. Habitaciones más populares
def getMostPopularRooms(pool, limit=5):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT r.room_number, r.floor,
               rt.name as room_type,
               COUNT(b.booking_id) as booking_count,
               SUM(DATEDIFF(b.check_out, b.check_in)) as total_nights,
               AVG(DATEDIFF(b.check_out, b.check_in)) as avg_stay
        FROM rooms r
        JOIN bookings b ON r.room_id = b.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        WHERE b.status IN ('completed', 'confirmed')
        GROUP BY r.room_id
        ORDER BY booking_count DESC
        LIMIT %s
    """, (limit,))
    rooms = cursor.fetchall()
    cursor.close()
    db.close()
    return rooms

# 15. Previsión de ocupación para próximos meses
def getOccupancyForecast(pool, months=6):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT 
            DATE_FORMAT(check_in, '%Y-%m') as month,
            COUNT(DISTINCT room_id) as booked_rooms,
            (SELECT COUNT(*) FROM rooms) as total_rooms,
            ROUND(COUNT(DISTINCT room_id) / (SELECT COUNT(*) FROM rooms) * 100, 2) as occupancy_rate
        FROM bookings
        WHERE check_in BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL %s MONTH)
        AND status IN ('confirmed', 'pending')
        GROUP BY DATE_FORMAT(check_in, '%Y-%m')
        ORDER BY month
    """, (months,))
    forecast = cursor.fetchall()
    cursor.close()
    db.close()
    return forecast

# 16. Huéspedes con preferencias de habitación
def getGuestsWithRoomPreferences(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT g.*, 
               rt.name as preferred_room_type,
               COUNT(b.booking_id) as bookings_count,
               SUM(DATEDIFF(b.check_out, b.check_in)) as total_nights
        FROM guests g
        JOIN bookings b ON g.guest_id = b.guest_id
        JOIN rooms r ON b.room_id = r.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        WHERE b.status IN ('completed', 'confirmed')
        GROUP BY g.guest_id, rt.room_type_id
        ORDER BY g.last_name, g.first_name, bookings_count DESC
    """)
    guests = cursor.fetchall()
    cursor.close()
    db.close()
    return guests

# 17. Estadísticas de métodos de pago
def getPaymentMethodStatistics(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT 
            method,
            COUNT(*) as transaction_count,
            SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END) as total_completed,
            SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) as total_pending,
            SUM(CASE WHEN status = 'failed' THEN amount ELSE 0 END) as total_failed,
            SUM(CASE WHEN amount < 0 THEN ABS(amount) ELSE 0 END) as total_refunded
        FROM payments
        GROUP BY method
        ORDER BY total_completed DESC
    """)
    stats = cursor.fetchall()
    cursor.close()
    db.close()
    return stats

# 18. Reservas con servicios adicionales
def getBookingsWithAdditionalServices(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT b.*, 
               g.first_name, g.last_name,
               r.room_number,
               GROUP_CONCAT(s.service_name SEPARATOR ', ') as services,
               SUM(s.price) as services_total
        FROM bookings b
        JOIN guests g ON b.guest_id = g.guest_id
        JOIN rooms r ON b.room_id = r.room_id
        LEFT JOIN booking_services bs ON b.booking_id = bs.booking_id
        LEFT JOIN services s ON bs.service_id = s.service_id
        WHERE b.status IN ('confirmed', 'pending', 'completed')
        GROUP BY b.booking_id
        HAVING services IS NOT NULL
        ORDER BY b.check_in
    """)
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

# 19. Habitaciones con tiempo promedio entre reservas
def getRoomsWithAverageIdleTime(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT r.room_number, r.floor,
               rt.name as room_type,
               AVG(DATEDIFF(b2.check_in, b1.check_out)) as avg_idle_days,
               COUNT(b1.booking_id) as bookings_count
        FROM rooms r
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        JOIN bookings b1 ON r.room_id = b1.room_id
        JOIN bookings b2 ON r.room_id = b2.room_id 
                        AND b2.check_in = (
                            SELECT MIN(check_in) 
                            FROM bookings 
                            WHERE room_id = r.room_id 
                            AND check_in > b1.check_out
                        )
        WHERE b1.status IN ('completed', 'confirmed')
        AND b2.status IN ('completed', 'confirmed')
        GROUP BY r.room_id
        ORDER BY avg_idle_days
    """)
    rooms = cursor.fetchall()
    cursor.close()
    db.close()
    return rooms

# 20. Comparativa de ingresos año actual vs año anterior
def getRevenueComparisonCurrentVsPreviousYear(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT 
            MONTH(check_in) as month,
            SUM(CASE WHEN YEAR(check_in) = YEAR(CURDATE()) THEN rt.base_price * DATEDIFF(check_out, check_in) ELSE 0 END) as current_year,
            SUM(CASE WHEN YEAR(check_in) = YEAR(CURDATE()) - 1 THEN rt.base_price * DATEDIFF(check_out, check_in) ELSE 0 END) as previous_year,
            CASE 
                WHEN SUM(CASE WHEN YEAR(check_in) = YEAR(CURDATE()) - 1 THEN rt.base_price * DATEDIFF(check_out, check_in) ELSE 0 END) = 0 THEN NULL
                ELSE ROUND((
                    SUM(CASE WHEN YEAR(check_in) = YEAR(CURDATE()) THEN rt.base_price * DATEDIFF(check_out, check_in) ELSE 0 END) - 
                    SUM(CASE WHEN YEAR(check_in) = YEAR(CURDATE()) - 1 THEN rt.base_price * DATEDIFF(check_out, check_in) ELSE 0 END)
                ) / SUM(CASE WHEN YEAR(check_in) = YEAR(CURDATE()) - 1 THEN rt.base_price * DATEDIFF(check_out, check_in) ELSE 0 END) * 100, 2)
            END as growth_percentage
        FROM bookings b
        JOIN rooms r ON b.room_id = r.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        WHERE YEAR(check_in) IN (YEAR(CURDATE()), YEAR(CURDATE()) - 1)
        AND b.status IN ('completed', 'confirmed')
        GROUP BY MONTH(check_in)
        ORDER BY MONTH(check_in)
    """)
    comparison = cursor.fetchall()
    cursor.close()
    db.close()
    return comparison

# 21. Temporadas altas y bajas
def getHighLowSeasons(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT 
            MONTH(check_in) as month,
            COUNT(DISTINCT room_id) as occupied_rooms,
            (SELECT COUNT(*) FROM rooms) as total_rooms,
            ROUND(COUNT(DISTINCT room_id) / (SELECT COUNT(*) FROM rooms) * 100, 2) as occupancy_rate,
            CASE 
                WHEN ROUND(COUNT(DISTINCT room_id) / (SELECT COUNT(*) FROM rooms) * 100, 2) > 70 THEN 'Alta'
                WHEN ROUND(COUNT(DISTINCT room_id) / (SELECT COUNT(*) FROM rooms) * 100, 2) < 40 THEN 'Baja'
                ELSE 'Media'
            END as season_type
        FROM bookings
        WHERE status IN ('completed', 'confirmed')
        GROUP BY MONTH(check_in)
        ORDER BY MONTH(check_in)
    """)
    seasons = cursor.fetchall()
    cursor.close()
    db.close()
    return seasons

# 22. Huéspedes con próximos cumpleaños
def getGuestsWithUpcomingBirthdays(pool, days=30):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT *,
               DATE_FORMAT(birthdate, '%m-%d') as birthdate_md,
               DATEDIFF(
                   DATE(CONCAT(YEAR(CURDATE()), '-', DATE_FORMAT(birthdate, '%m-%d'))),
                   CURDATE()
               ) as days_until_birthday
        FROM guests
        WHERE birthdate IS NOT NULL
        AND DATEDIFF(
            DATE(CONCAT(YEAR(CURDATE()), '-', DATE_FORMAT(birthdate, '%m-%d'))),
            CURDATE()
        ) BETWEEN 0 AND %s
        ORDER BY days_until_birthday
    """, (days,))
    guests = cursor.fetchall()
    cursor.close()
    db.close()
    return guests

# 23. Reservas con huéspedes recurrentes
def getBookingsWithRepeatGuests(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT b.*, 
               g.first_name, g.last_name,
               r.room_number,
               rt.name as room_type,
               (SELECT COUNT(*) FROM bookings WHERE guest_id = g.guest_id) as guest_booking_count,
               (SELECT MIN(check_in) FROM bookings WHERE guest_id = g.guest_id AND booking_id != b.booking_id) as first_visit,
               (SELECT MAX(check_in) FROM bookings WHERE guest_id = g.guest_id AND booking_id != b.booking_id) as last_visit
        FROM bookings b
        JOIN guests g ON b.guest_id = g.guest_id
        JOIN rooms r ON b.room_id = r.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        WHERE b.status IN ('confirmed', 'pending', 'completed')
        AND EXISTS (
            SELECT 1 FROM bookings 
            WHERE guest_id = g.guest_id 
            AND booking_id != b.booking_id
        )
        ORDER BY guest_booking_count DESC, b.check_in
    """)
    bookings = cursor.fetchall()
    cursor.close()
    db.close()
    return bookings

# 24. Análisis de duración de estancia
def getStayDurationAnalysis(pool):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT 
            rt.name as room_type,
            AVG(DATEDIFF(b.check_out, b.check_in)) as avg_stay,
            MIN(DATEDIFF(b.check_out, b.check_in)) as min_stay,
            MAX(DATEDIFF(b.check_out, b.check_in)) as max_stay,
            STDDEV(DATEDIFF(b.check_out, b.check_in)) as std_dev,
            COUNT(b.booking_id) as bookings_count
        FROM bookings b
        JOIN rooms r ON b.room_id = r.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        WHERE b.status IN ('completed', 'confirmed')
        GROUP BY rt.name
        ORDER BY avg_stay DESC
    """)
    analysis = cursor.fetchall()
    cursor.close()
    db.close()
    return analysis

# 25. Previsión de ingresos para próximos meses
def getRevenueForecast(pool, months=6):
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("""
        SELECT 
            DATE_FORMAT(check_in, '%Y-%m') as month,
            SUM(rt.base_price * DATEDIFF(check_out, check_in)) as forecasted_revenue,
            COUNT(DISTINCT b.booking_id) as booking_count
        FROM bookings b
        JOIN rooms r ON b.room_id = r.room_id
        JOIN room_types rt ON r.room_type_id = rt.room_type_id
        WHERE b.status = 'confirmed'
        AND b.check_in BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL %s MONTH)
        GROUP BY DATE_FORMAT(check_in, '%Y-%m')
        ORDER BY month
    """, (months,))
    forecast = cursor.fetchall()
    cursor.close()
    db.close()
    return forecast
