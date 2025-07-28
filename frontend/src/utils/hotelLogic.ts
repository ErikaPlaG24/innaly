// Utilidades para lógica de negocio hotelera

/**
 * Valida si una habitación está disponible para las fechas especificadas
 */
export const isRoomAvailableForDates = (
  room: any,
  checkIn: string,
  checkOut: string,
  existingBookings: any[],
  excludeBookingId?: string
): boolean => {
  if (!room || room.status === 'maintenance' || room.status === 'cleaning') {
    return false;
  }

  const newCheckIn = new Date(checkIn);
  const newCheckOut = new Date(checkOut);

  // Verificar conflictos con reservas existentes
  const conflicts = existingBookings.filter(booking => {
    // Excluir la reserva que se está editando
    if (excludeBookingId && booking.booking_id === excludeBookingId) {
      return false;
    }

    // Solo verificar reservas confirmadas o pendientes
    if (!['confirmed', 'pending'].includes(booking.status)) {
      return false;
    }

    // Solo verificar misma habitación
    if (booking.room_id !== room.room_id) {
      return false;
    }

    const existingCheckIn = new Date(booking.check_in);
    const existingCheckOut = new Date(booking.check_out);

    // Verificar solapamiento de fechas
    return !(newCheckOut <= existingCheckIn || newCheckIn >= existingCheckOut);
  });

  return conflicts.length === 0;
};

/**
 * Obtiene el próximo estado de habitación basado en el estado de la reserva
 */
export const getNextRoomStatus = (bookingStatus: string, currentRoomStatus: string): string => {
  switch (bookingStatus) {
    case 'confirmed':
      return 'occupied';
    case 'completed':
      return 'cleaning';
    case 'cancelled':
    case 'no_show':
      return 'available';
    case 'pending':
      // Para pending, mantener el estado actual a menos que sea occupied
      return currentRoomStatus === 'occupied' ? 'available' : currentRoomStatus;
    default:
      return currentRoomStatus;
  }
};

/**
 * Valida las fechas de check-in y check-out
 */
export const validateBookingDates = (checkIn: string, checkOut: string, isEdit: boolean = false): string | null => {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (checkInDate >= checkOutDate) {
    return 'La fecha de check-out debe ser posterior a la fecha de check-in';
  }

  if (!isEdit && checkInDate < today) {
    return 'La fecha de check-in no puede ser en el pasado';
  }

  const daysDifference = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
  if (daysDifference > 30) {
    return 'La reserva no puede exceder 30 días';
  }

  return null;
};

/**
 * Calcula el costo total de una reserva
 */
export const calculateBookingCost = (
  roomType: any,
  checkIn: string,
  checkOut: string,
  adults: number,
  children: number
): number => {
  if (!roomType || !roomType.base_price) {
    return 0;
  }

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));

  let totalCost = roomType.base_price * nights;

  // Costo adicional por huéspedes extra (a partir del 3er adulto)
  if (adults > 2) {
    const extraAdults = adults - 2;
    totalCost += extraAdults * (roomType.base_price * 0.5) * nights; // 50% extra por adulto adicional
  }

  // Costo por niños (25% del precio base por noche)
  if (children > 0) {
    totalCost += children * (roomType.base_price * 0.25) * nights;
  }

  return parseFloat(totalCost.toFixed(2));
};

/**
 * Verifica si una habitación puede cambiar de estado
 */
export const canChangeRoomStatus = (currentStatus: string, newStatus: string, hasActiveBookings: boolean): boolean => {
  // No se puede cambiar a disponible si hay reservas activas
  if (newStatus === 'available' && hasActiveBookings) {
    return false;
  }

  // No se puede cambiar de mantenimiento directamente a ocupada
  if (currentStatus === 'maintenance' && newStatus === 'occupied') {
    return false;
  }

  // Transiciones válidas
  const validTransitions: { [key: string]: string[] } = {
    'available': ['occupied', 'maintenance', 'cleaning'],
    'occupied': ['available', 'cleaning', 'maintenance'],
    'cleaning': ['available', 'maintenance'],
    'maintenance': ['available', 'cleaning']
  };

  return validTransitions[currentStatus]?.includes(newStatus) || false;
};

/**
 * Obtiene habitaciones disponibles para fechas específicas
 */
export const getAvailableRooms = (
  rooms: any[],
  bookings: any[],
  checkIn: string,
  checkOut: string,
  excludeBookingId?: string
): any[] => {
  return rooms.filter(room => 
    isRoomAvailableForDates(room, checkIn, checkOut, bookings, excludeBookingId)
  );
};

/**
 * Formatea el estado de habitación para mostrar
 */
export const formatRoomStatus = (status: string): string => {
  const statusMap: { [key: string]: string } = {
    'available': 'Disponible',
    'occupied': 'Ocupada',
    'cleaning': 'Limpieza',
    'maintenance': 'Mantenimiento'
  };

  return statusMap[status] || status;
};

/**
 * Obtiene el color para el estado de habitación
 */
export const getRoomStatusColor = (status: string): { backgroundColor: string; color: string } => {
  switch (status) {
    case 'available':
      return { backgroundColor: '#4caf50', color: 'white' };
    case 'occupied':
      return { backgroundColor: '#f44336', color: 'white' };
    case 'cleaning':
      return { backgroundColor: '#9c27b0', color: 'white' };
    case 'maintenance':
      return { backgroundColor: '#ff9800', color: 'white' };
    default:
      return { backgroundColor: '#9e9e9e', color: 'white' };
  }
};
