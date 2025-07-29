# 🔄 Flujo de Reserva Integrado con API

## ✅ **Estado Actual del Flujo Corregido**

### **1. FormularioReserva** ✅
- **Auto-llenado**: Datos del guest autenticado se pre-llenan automáticamente
- **Datos de habitación**: Se obtienen de la URL y API (roomId, roomType, etc.)
- **Cálculos**: Precio total, noches, etc. se calculan automáticamente
- **localStorage**: Guarda datos completos en `datosReserva`

### **2. MetodoPago** ✅
- **Validaciones**: Número de tarjeta, CVV, fecha de caducidad
- **localStorage**: Guarda método de pago en `metodoPago`
- **Redirección**: Va a confirmación después de validar

### **3. ConfirmacionReserva** ✅
- **Creación automática**: Al cargar la página, crea booking y payment
- **API Integration**: 
  - `POST /bookings/` - Backend genera `booking_id` automáticamente
  - `POST /payments/` - Backend genera `payment_id` automáticamente
- **Estados**: Loading, success, error
- **Cleanup**: Limpia localStorage después de crear

## 🏗️ **Estructura de Datos**

### **localStorage 'datosReserva'**
```javascript
{
  datosPersonales: {
    nombre: "Juan",
    apellidos: "Pérez", 
    email: "juan@email.com"
  },
  habitacion: {
    roomId: "uuid-room",
    roomNumber: "101",
    roomTypeId: 1,
    roomTypeName: "Doble",
    basePrice: 80.00,
    capacity: 2,
    amenities: "wifi, tv, minibar"
  },
  fechas: {
    checkIn: "2025-07-30",
    checkOut: "2025-08-02", 
    guests: 2,
    nights: 3
  },
  costoTotal: 240.00,
  guestData: { ... } // Datos del guest autenticado
}
```

### **API Booking Request**
```javascript
{
  guest_id: "guest-uuid",
  room_id: "room-uuid", 
  source: "website",
  status: "confirmed",
  check_in: "2025-07-30",
  check_out: "2025-08-02",
  adults: 2,
  children: 0,
  special_requests: ""
}
```

### **API Payment Request**
```javascript
{
  booking_id: "booking-uuid-generado-por-backend",
  method: "credit_card",
  status: "completed", 
  amount: 240.00,
  details: "Pago con tarjeta ****-1234",
  transaction_id: "TX_1738012345"
}
```

## 🔧 **Próximos Pasos**

1. **Ejecutar SQL**: `add_guest_password.sql` para agregar password a guests
2. **Probar flujo completo**: Guest login → Buscar habitación → Reservar → Pagar → Confirmar
3. **Verificar**: Que se crean registros en `bookings` y `payments` correctamente

## 🐛 **Posibles Issues**

- **Guest password**: Verificar que la columna existe en la DB
- **Room availability**: Verificar que la habitación esté disponible
- **Backend URLs**: Verificar que los endpoints respondan correctamente

El flujo ahora está completamente integrado con la API y el backend maneja la generación de UUIDs automáticamente.
