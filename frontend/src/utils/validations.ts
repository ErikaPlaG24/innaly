// Validaciones para formularios del sistema hotelero

export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

/**
 * Valida un email
 */
export const validateEmail = (email: string): ValidationResult => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email.trim()) {
    return { isValid: false, message: 'El email es requerido' };
  }
  
  if (!emailRegex.test(email)) {
    return { isValid: false, message: 'Formato de email inválido' };
  }
  
  return { isValid: true };
};

/**
 * Valida un teléfono
 */
export const validatePhone = (phone: string): ValidationResult => {
  const phoneRegex = /^[+]?[\d\s\-()]{8,20}$/;
  
  if (!phone.trim()) {
    return { isValid: false, message: 'El teléfono es requerido' };
  }
  
  if (!phoneRegex.test(phone)) {
    return { isValid: false, message: 'Formato de teléfono inválido' };
  }
  
  return { isValid: true };
};

/**
 * Valida nombres (solo letras y espacios)
 */
export const validateName = (name: string, fieldName: string = 'nombre'): ValidationResult => {
  const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  
  if (!name.trim()) {
    return { isValid: false, message: `El ${fieldName} es requerido` };
  }
  
  if (name.trim().length < 2) {
    return { isValid: false, message: `El ${fieldName} debe tener al menos 2 caracteres` };
  }
  
  if (name.trim().length > 50) {
    return { isValid: false, message: `El ${fieldName} no puede exceder 50 caracteres` };
  }
  
  if (!nameRegex.test(name.trim())) {
    return { isValid: false, message: `El ${fieldName} solo puede contener letras y espacios` };
  }
  
  return { isValid: true };
};

/**
 * Valida fecha de nacimiento
 */
export const validateBirthdate = (birthdate: string): ValidationResult => {
  if (!birthdate) {
    return { isValid: false, message: 'La fecha de nacimiento es requerida' };
  }
  
  const birth = new Date(birthdate);
  const mexicoCityToday = getMexicoCityTodayDate();
  
  const minAge = 18;
  const maxAge = 120;
  
  if (isNaN(birth.getTime())) {
    return { isValid: false, message: 'Fecha de nacimiento inválida' };
  }
  
  const age = mexicoCityToday.getFullYear() - birth.getFullYear();
  const monthDiff = mexicoCityToday.getMonth() - birth.getMonth();
  const dayDiff = mexicoCityToday.getDate() - birth.getDate();
  
  // Ajustar edad si no ha cumplido años este año
  const actualAge = age - (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? 1 : 0);
  
  if (actualAge < minAge) {
    return { isValid: false, message: 'Debe ser mayor de 18 años' };
  }
  
  if (actualAge > maxAge) {
    return { isValid: false, message: 'Edad inválida' };
  }
  
  return { isValid: true };
};

/**
 * Valida fechas de check-in y check-out para reservas
 */
export const validateReservationDates = (
  checkIn: string, 
  checkOut: string, 
  isEdit: boolean = false
): ValidationResult => {
  if (!checkIn) {
    return { isValid: false, message: 'La fecha de check-in es requerida' };
  }
  
  if (!checkOut) {
    return { isValid: false, message: 'La fecha de check-out es requerida' };
  }
  
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  
  if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
    return { isValid: false, message: 'Fechas inválidas' };
  }
  
  if (checkInDate >= checkOutDate) {
    return { isValid: false, message: 'La fecha de check-out debe ser posterior a la fecha de check-in' };
  }
  
  if (!isEdit && isBeforeTodayMexicoCity(checkIn)) {
    return { isValid: false, message: 'La fecha de check-in no puede ser anterior al día de hoy' };
  }
  
  // Máximo 30 días de reserva
  const daysDifference = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
  if (daysDifference > 30) {
    return { isValid: false, message: 'La reserva no puede exceder 30 días' };
  }
  
  // Mínimo 1 día de reserva
  if (daysDifference < 1) {
    return { isValid: false, message: 'La reserva debe ser de al menos 1 día' };
  }
  
  return { isValid: true };
};

/**
 * Valida número de huéspedes
 */
export const validateGuests = (adults: number, children: number, roomCapacity: number): ValidationResult => {
  if (adults < 1) {
    return { isValid: false, message: 'Debe haber al menos 1 adulto' };
  }
  
  if (adults > 6) {
    return { isValid: false, message: 'Máximo 6 adultos por reserva' };
  }
  
  if (children < 0) {
    return { isValid: false, message: 'El número de niños no puede ser negativo' };
  }
  
  if (children > 4) {
    return { isValid: false, message: 'Máximo 4 niños por reserva' };
  }
  
  const totalGuests = adults + children;
  if (totalGuests > roomCapacity) {
    return { 
      isValid: false, 
      message: `La habitación solo tiene capacidad para ${roomCapacity} personas` 
    };
  }
  
  return { isValid: true };
};

/**
 * Valida precio (números positivos)
 */
export const validatePrice = (price: number | string, fieldName: string = 'precio'): ValidationResult => {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  
  if (isNaN(numPrice)) {
    return { isValid: false, message: `El ${fieldName} debe ser un número válido` };
  }
  
  if (numPrice < 0) {
    return { isValid: false, message: `El ${fieldName} no puede ser negativo` };
  }
  
  if (numPrice > 10000) {
    return { isValid: false, message: `El ${fieldName} no puede exceder $10,000` };
  }
  
  return { isValid: true };
};

/**
 * Valida número de habitación
 */
export const validateRoomNumber = (roomNumber: string): ValidationResult => {
  const roomRegex = /^[A-Za-z0-9]{1,10}$/;
  
  if (!roomNumber.trim()) {
    return { isValid: false, message: 'El número de habitación es requerido' };
  }
  
  if (!roomRegex.test(roomNumber)) {
    return { isValid: false, message: 'Formato de número de habitación inválido' };
  }
  
  return { isValid: true };
};

/**
 * Valida contraseña
 */
export const validatePassword = (password: string, isRequired: boolean = true): ValidationResult => {
  if (!password && isRequired) {
    return { isValid: false, message: 'La contraseña es requerida' };
  }
  
  if (password && password.length < 6) {
    return { isValid: false, message: 'La contraseña debe tener al menos 6 caracteres' };
  }
  
  if (password && password.length > 50) {
    return { isValid: false, message: 'La contraseña no puede exceder 50 caracteres' };
  }
  
  return { isValid: true };
};

/**
 * Valida dirección
 */
export const validateAddress = (address: string): ValidationResult => {
  if (!address.trim()) {
    return { isValid: false, message: 'La dirección es requerida' };
  }
  
  if (address.trim().length < 10) {
    return { isValid: false, message: 'La dirección debe tener al menos 10 caracteres' };
  }
  
  if (address.trim().length > 200) {
    return { isValid: false, message: 'La dirección no puede exceder 200 caracteres' };
  }
  
  return { isValid: true };
};

/**
 * Valida username
 */
export const validateUsername = (username: string): ValidationResult => {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  
  if (!username.trim()) {
    return { isValid: false, message: 'El nombre de usuario es requerido' };
  }
  
  if (!usernameRegex.test(username)) {
    return { 
      isValid: false, 
      message: 'El nombre de usuario solo puede contener letras, números y guiones bajos (3-20 caracteres)' 
    };
  }
  
  return { isValid: true };
};

/**
 * Valida formulario completo de huésped
 */
export const validateGuestForm = (formData: {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birthdate?: string;
  address?: string;
}): { [key: string]: string } => {
  const errors: { [key: string]: string } = {};
  
  const nameValidation = validateName(formData.first_name, 'nombre');
  if (!nameValidation.isValid) {
    errors.first_name = nameValidation.message!;
  }
  
  const lastNameValidation = validateName(formData.last_name, 'apellido');
  if (!lastNameValidation.isValid) {
    errors.last_name = lastNameValidation.message!;
  }
  
  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.message!;
  }
  
  const phoneValidation = validatePhone(formData.phone);
  if (!phoneValidation.isValid) {
    errors.phone = phoneValidation.message!;
  }
  
  if (formData.birthdate) {
    const birthdateValidation = validateBirthdate(formData.birthdate);
    if (!birthdateValidation.isValid) {
      errors.birthdate = birthdateValidation.message!;
    }
  }
  
  if (formData.address) {
    const addressValidation = validateAddress(formData.address);
    if (!addressValidation.isValid) {
      errors.address = addressValidation.message!;
    }
  }
  
  return errors;
};

/**
 * Obtiene la fecha actual en la zona horaria de Ciudad de México
 */
export const getMexicoCityToday = (): string => {
  const today = new Date();
  const mexicoCityToday = new Date(today.toLocaleString("en-US", {timeZone: "America/Mexico_City"}));
  return mexicoCityToday.toISOString().split('T')[0];
};

/**
 * Obtiene la fecha actual de Ciudad de México como objeto Date
 */
export const getMexicoCityTodayDate = (): Date => {
  const today = new Date();
  const mexicoCityToday = new Date(today.toLocaleString("en-US", {timeZone: "America/Mexico_City"}));
  mexicoCityToday.setHours(0, 0, 0, 0);
  return mexicoCityToday;
};

/**
 * Convierte una fecha a la zona horaria de Ciudad de México
 */
export const toMexicoCityDate = (date: Date | string): Date => {
  const inputDate = typeof date === 'string' ? new Date(date) : date;
  return new Date(inputDate.toLocaleString("en-US", {timeZone: "America/Mexico_City"}));
};

/**
 * Compara si una fecha es antes que hoy en Ciudad de México
 */
export const isBeforeTodayMexicoCity = (date: string): boolean => {
  // Normaliza ambas fechas a formato YYYY-MM-DD para evitar problemas de zona horaria
  const inputDateStr = typeof date === 'string' ? date.slice(0, 10) : '';
  const todayMexicoStr = getMexicoCityToday();
  // Solo retorna true si la fecha es estrictamente menor que hoy
  return inputDateStr < todayMexicoStr;
};
