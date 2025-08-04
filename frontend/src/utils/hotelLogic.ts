// Utilidades para lógica de negocio hotelera
import { isBeforeTodayMexicoCity } from './validations';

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
  if (!room || !checkIn || !checkOut) {
    return false;
  }

  // Habitaciones en mantenimiento o limpieza no están disponibles para nuevas reservas
  if (room.status === 'maintenance') {
    return false;
  }

  const newCheckIn = new Date(checkIn);
  const newCheckOut = new Date(checkOut);

  // Validar que las fechas sean válidas
  if (isNaN(newCheckIn.getTime()) || isNaN(newCheckOut.getTime())) {
    return false;
  }

  // Verificar conflictos con reservas existentes
  const conflicts = existingBookings.filter(booking => {
    // Excluir la reserva que se está editando
    if (excludeBookingId && booking.booking_id === excludeBookingId) {
      return false;
    }

    // Solo verificar reservas activas (confirmadas o pendientes)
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
    // Dos reservas se solapan si:
    // - La nueva check-in es antes de la existing check-out Y
    // - La nueva check-out es después de la existing check-in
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

  if (checkInDate >= checkOutDate) {
    return 'La fecha de check-out debe ser posterior a la fecha de check-in';
  }

  if (!isEdit && isBeforeTodayMexicoCity(checkIn)) {
    return 'La fecha de check-in no puede ser anterior al día de hoy';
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

/**
 * Cliente: Filtra habitaciones disponibles según criterios del cliente
 */
export const filterAvailableRoomsForCustomer = (
  rooms: any[],
  filters: {
    checkIn: string;
    checkOut: string;
    guests: number;
    minPrice?: number;
    maxPrice?: number;
    roomType?: string;
  }
): any[] => {
  return rooms.filter(room => {
    // Verificar disponibilidad básica
    if (room.status !== 'available') return false;
    
    // Verificar capacidad
    if (room.room_type?.capacity < filters.guests) return false;
    
    // Filtros opcionales
    if (filters.minPrice && room.room_type?.base_price < filters.minPrice) return false;
    if (filters.maxPrice && room.room_type?.base_price > filters.maxPrice) return false;
    if (filters.roomType && room.room_type?.name !== filters.roomType) return false;
    
    return true;
  });
};

/**
 * Cliente: Calcula el número de noches de una reserva
 */
export const calculateNights = (checkIn: string, checkOut: string): number => {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  return Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
};

/**
 * Cliente: Formatea el precio con moneda
 */
export const formatPrice = (price: number, currency: string = 'MXN'): string => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: currency,
  }).format(price);
};

/**
 * Cliente: Valida datos del huésped
 */
export const validateGuestData = (guestData: {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birthdate?: string;
  address?: string;
}): string[] => {
  const errors: string[] = [];
  
  if (!guestData.first_name?.trim()) {
    errors.push('El nombre es requerido');
  }
  
  if (!guestData.last_name?.trim()) {
    errors.push('El apellido es requerido');
  }
  
  if (!guestData.email?.trim()) {
    errors.push('El email es requerido');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestData.email)) {
    errors.push('El email no es válido');
  }
  
  if (!guestData.phone?.trim()) {
    errors.push('El teléfono es requerido');
  } else if (!/^\+?[\d\s-()]+$/.test(guestData.phone)) {
    errors.push('El teléfono no es válido');
  }
  
  if (guestData.birthdate) {
    const birthDate = new Date(guestData.birthdate);
    const today = new Date();
    
    // Convertir a zona horaria de Ciudad de México
    const mexicoCityToday = new Date(today.toLocaleString("en-US", {timeZone: "America/Mexico_City"}));
    
    const age = mexicoCityToday.getFullYear() - birthDate.getFullYear();
    const monthDiff = mexicoCityToday.getMonth() - birthDate.getMonth();
    const dayDiff = mexicoCityToday.getDate() - birthDate.getDate();
    
    // Ajustar edad si no ha cumplido años este año
    const actualAge = age - (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? 1 : 0);
    
    if (actualAge < 18) {
      errors.push('Debe ser mayor de 18 años para hacer una reserva');
    }
  }
  
  return errors;
};

/**
 * Cliente: Formatea el estado de la reserva
 */
export const formatBookingStatus = (status: string): string => {
  const statusMap: { [key: string]: string } = {
    'pending': 'Pendiente',
    'confirmed': 'Confirmada',
    'cancelled': 'Cancelada',
    'completed': 'Completada',
    'no_show': 'No se presentó'
  };

  return statusMap[status] || status;
};

/**
 * Cliente: Obtiene el color para el estado de la reserva
 */
export const getBookingStatusColor = (status: string): { backgroundColor: string; color: string } => {
  switch (status) {
    case 'confirmed':
      return { backgroundColor: '#4caf50', color: 'white' };
    case 'pending':
      return { backgroundColor: '#ff9800', color: 'white' };
    case 'cancelled':
      return { backgroundColor: '#f44336', color: 'white' };
    case 'completed':
      return { backgroundColor: '#2196f3', color: 'white' };
    case 'no_show':
      return { backgroundColor: '#9e9e9e', color: 'white' };
    default:
      return { backgroundColor: '#9e9e9e', color: 'white' };
  }
};

/**
 * Cliente: Verifica si una reserva puede ser cancelada
 */
export const canCancelBooking = (booking: any): boolean => {
  if (!booking) return false;
  
  const checkInDate = new Date(booking.check_in);
  const today = new Date();
  const hoursUntilCheckIn = (checkInDate.getTime() - today.getTime()) / (1000 * 60 * 60);
  
  // Solo se puede cancelar si es pending o confirmed y faltan más de 24 horas
  return ['pending', 'confirmed'].includes(booking.status) && hoursUntilCheckIn > 24;
};

/**
 * Cliente: Genera datos para crear una nueva reserva
 */
export const generateBookingData = (
  guestId: string,
  roomId: string,
  checkIn: string,
  checkOut: string,
  adults: number,
  children: number = 0,
  specialRequests?: string
) => {
  return {
    guest_id: guestId,
    room_id: roomId,
    source: 'website',
    status: 'pending',
    check_in: checkIn,
    check_out: checkOut,
    adults,
    children,
    special_requests: specialRequests || '',
  };
};

/**
 * Verifica si hay conflictos de fechas entre reservas
 */
export const hasDateConflict = (
  newCheckIn: string,
  newCheckOut: string,
  existingCheckIn: string,
  existingCheckOut: string
): boolean => {
  const newStart = new Date(newCheckIn);
  const newEnd = new Date(newCheckOut);
  const existingStart = new Date(existingCheckIn);
  const existingEnd = new Date(existingCheckOut);

  // Validar fechas válidas
  if (isNaN(newStart.getTime()) || isNaN(newEnd.getTime()) || 
      isNaN(existingStart.getTime()) || isNaN(existingEnd.getTime())) {
    return true; // Si hay fechas inválidas, considerar como conflicto por seguridad
  }

  // Dos reservas NO tienen conflicto si:
  // - La nueva termina antes o cuando empieza la existente (newEnd <= existingStart)
  // - La nueva empieza después o cuando termina la existente (newStart >= existingEnd)
  return !(newEnd <= existingStart || newStart >= existingEnd);
};

/**
 * Obtiene todas las reservas que entran en conflicto con las fechas dadas
 */
export const getConflictingBookings = (
  roomId: string,
  checkIn: string,
  checkOut: string,
  existingBookings: any[],
  excludeBookingId?: string
): any[] => {
  return existingBookings.filter(booking => {
    // Excluir la reserva que se está editando
    if (excludeBookingId && booking.booking_id === excludeBookingId) {
      return false;
    }

    // Solo verificar reservas de la misma habitación
    if (booking.room_id !== roomId) {
      return false;
    }

    // Solo verificar reservas activas
    if (!['confirmed', 'pending'].includes(booking.status)) {
      return false;
    }

    // Verificar si hay conflicto de fechas
    return hasDateConflict(checkIn, checkOut, booking.check_in, booking.check_out);
  });
};
