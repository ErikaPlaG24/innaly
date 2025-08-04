'use client'
import React, { useState, useEffect } from 'react';
import { Paper, Typography, Container, Box, Chip, TextField } from '@mui/material';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useGetRoomByIdQuery, useGetRoomTypeByIdQuery, useGetAllBookingsQuery } from '@/store/store';
import DatosPersonales from '@/components/FormularioReserva/DatosPersonales';
import SiguienteButton from '@/components/FormularioReserva/SiguienteButton';
import { formatPrice, calculateBookingCost, calculateNights, isRoomAvailableForDates } from '@/utils/hotelLogic';
import { validateGuestForm, validateReservationDates, validateGuests, getMexicoCityToday } from '@/utils/validations';

interface FormData {
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  fechaNacimiento: string;
  direccion: string;
}

interface FechasReserva {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
}

interface ReservaData {
  solicitudesEspeciales: string;
}

export default function FormularioReserva() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { guest } = useSelector((state: RootState) => state.auth);
  
  // Obtener parámetros de la URL
  const roomId = searchParams.get('roomId');
  const checkInFromURL = searchParams.get('checkIn');
  const checkOutFromURL = searchParams.get('checkOut');
  const guestsFromURL = parseInt(searchParams.get('guests') || '1');
  
  // Estado para las fechas de reserva (con valores por defecto)
  const [fechasReserva, setFechasReserva] = useState<FechasReserva>({
    checkIn: checkInFromURL || '',
    checkOut: checkOutFromURL || '',
    adults: parseInt(searchParams.get('adults') || '1'),
    children: parseInt(searchParams.get('children') || '0')
  });

  // Estado para datos adicionales de la reserva
  const [reservaData, setReservaData] = useState<ReservaData>({
    solicitudesEspeciales: ''
  });
  
  // Obtener datos de la habitación
  const { data: roomData } = useGetRoomByIdQuery(roomId || '', {
    skip: !roomId
  });
  
  const { data: roomTypeData } = useGetRoomTypeByIdQuery(
    roomData?.room?.room_type_id || '', 
    {
      skip: !roomData?.room?.room_type_id
    }
  );

  // Obtener todas las reservas para verificar disponibilidad
  const { data: bookingsData } = useGetAllBookingsQuery();
  const bookingsArray = bookingsData?.bookings || [];

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    apellidos: '',
    email: '',
    telefono: '',
    fechaNacimiento: '',
    direccion: ''
  });

  // Pre-llenar el formulario con datos del huésped si está autenticado
  useEffect(() => {
    if (guest) {
      setFormData({
        nombre: guest.first_name || '',
        apellidos: guest.last_name || '',
        email: guest.email || '',
        telefono: guest.phone || '',
        fechaNacimiento: guest.birthdate || '',
        direccion: guest.address || ''
      });
    }
  }, [guest]);

  // Validar disponibilidad de habitación en tiempo real cuando cambien las fechas
  useEffect(() => {
    if (fechasReserva.checkIn && fechasReserva.checkOut && roomData?.room) {
      const isAvailable = isRoomAvailableForDates(
        roomData.room,
        fechasReserva.checkIn,
        fechasReserva.checkOut,
        bookingsArray
      );

      if (!isAvailable) {
        setErrors(prev => ({
          ...prev,
          disponibilidad: 'La habitación no está disponible para las fechas seleccionadas'
        }));
      } else {
        // Limpiar error de disponibilidad si la habitación está disponible
        setErrors(prev => {
          const newErrors = { ...prev };
          if (newErrors.disponibilidad) {
            delete newErrors.disponibilidad;
          }
          return newErrors;
        });
      }
    }
  }, [fechasReserva.checkIn, fechasReserva.checkOut, roomData?.room, bookingsArray]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpiar error cuando el usuario comience a escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleFechaChange = (field: keyof FechasReserva, value: string | number) => {
    setFechasReserva(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpiar errores de fechas cuando se modifiquen
    if (field === 'checkIn' || field === 'checkOut') {
      setErrors(prev => ({
        ...prev,
        fechas: '',
        huespedes: '',
        disponibilidad: ''
      }));
    }
  };

  const handleReservaChange = (field: keyof ReservaData, value: string) => {
    setReservaData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSiguiente = () => {
    // Validar formulario de datos personales
    const formErrors = validateGuestForm({
      first_name: formData.nombre,
      last_name: formData.apellidos,
      email: formData.email,
      phone: formData.telefono,
      birthdate: formData.fechaNacimiento,
      address: formData.direccion
    });

    // Validar fechas de reserva
    const dateValidation = validateReservationDates(
      fechasReserva.checkIn,
      fechasReserva.checkOut,
      false
    );

    if (!dateValidation.isValid) {
      formErrors.fechas = dateValidation.message!;
    }

    // Validar número de huéspedes si tenemos datos de la habitación
    if (roomTypeData?.room_type) {
      const guestsValidation = validateGuests(
        fechasReserva.adults,
        fechasReserva.children,
        roomTypeData.room_type.capacity
      );
      
      if (!guestsValidation.isValid) {
        formErrors.huespedes = guestsValidation.message!;
      }
    }

    // Validar disponibilidad de habitación
    if (roomData?.room && fechasReserva.checkIn && fechasReserva.checkOut) {
      const isAvailable = isRoomAvailableForDates(
        roomData.room,
        fechasReserva.checkIn,
        fechasReserva.checkOut,
        bookingsArray
      );

      if (!isAvailable) {
        formErrors.disponibilidad = 'La habitación no está disponible para las fechas seleccionadas. Por favor, elija otras fechas.';
      }
    }

    // Si hay errores, mostrarlos y no continuar
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    // Validar que tenemos los datos mínimos
    if (!roomId) {
      setErrors({ general: 'No se encontró información de la habitación' });
      return;
    }

    if (!fechasReserva.checkIn || !fechasReserva.checkOut) {
      setErrors({ fechas: 'Por favor selecciona las fechas de check-in y check-out' });
      return;
    }

    // Preparar datos completos de la reserva
    const datosReservaCompletos = {
      // Datos personales del formulario (para actualizar guest si es necesario)
      datosPersonales: {
        first_name: formData.nombre,
        last_name: formData.apellidos,
        email: formData.email,
        phone: formData.telefono,
        birthdate: formData.fechaNacimiento || null,
        address: formData.direccion || null
      },

      // ID del guest autenticado (si existe)
      guestId: guest?.guest_id || null,
      
      // Datos de la habitación seleccionada
      habitacion: {
        roomId,
        roomNumber: roomData?.room?.room_number,
        roomTypeId: roomData?.room?.room_type_id,
        roomTypeName: roomTypeData?.room_type?.name,
        basePrice: roomTypeData?.room_type?.base_price,
        capacity: roomTypeData?.room_type?.capacity,
        amenities: roomTypeData?.room_type?.amenities
      },
      
      // Datos de fechas y huéspedes (para la tabla bookings)
      fechas: {
        checkIn: fechasReserva.checkIn || null,
        checkOut: fechasReserva.checkOut || null,
        adults: fechasReserva.adults || 1,
        children: fechasReserva.children || 0,
        total_guests: fechasReserva.adults + fechasReserva.children,
        nights: fechasReserva.checkIn && fechasReserva.checkOut ? calculateNights(fechasReserva.checkIn, fechasReserva.checkOut) : 0
      },

      // Datos adicionales de la reserva
      reservaInfo: {
        source: 'website',
        status: 'pending',
        special_requests: reservaData.solicitudesEspeciales || null
      },
      
      // Costo total calculado
      costoTotal: fechasReserva.checkIn && fechasReserva.checkOut && roomTypeData?.room_type 
        ? calculateBookingCost(roomTypeData.room_type, fechasReserva.checkIn, fechasReserva.checkOut, fechasReserva.adults, fechasReserva.children)
        : 0,
      
      // Datos del huésped autenticado (si existe)
      guestData: guest
    };

    // Guardar datos completos en localStorage
    localStorage.setItem('datosReserva', JSON.stringify(datosReservaCompletos));
    
    // Navegar al siguiente paso
    router.push('/customer/metodoPago');
  };

  const isFormValid = formData.nombre.trim() && 
                      formData.apellidos.trim() && 
                      formData.email.trim() && 
                      formData.telefono.trim() &&
                      fechasReserva.checkIn && 
                      fechasReserva.checkOut &&
                      fechasReserva.adults > 0 &&
                      !errors.disponibilidad;
  
  const nights = fechasReserva.checkIn && fechasReserva.checkOut ? calculateNights(fechasReserva.checkIn, fechasReserva.checkOut) : 0;
  const totalCost = fechasReserva.checkIn && fechasReserva.checkOut && roomTypeData?.room_type 
    ? calculateBookingCost(roomTypeData.room_type, fechasReserva.checkIn, fechasReserva.checkOut, fechasReserva.adults, fechasReserva.children)
    : 0;

  return (
    <Container maxWidth="md" className="py-12">
      <div className="min-h-[70vh] flex flex-col justify-center">
        <Typography 
          variant="h3" 
          component="h1" 
          sx={{ 
            textAlign: 'center',
            marginBottom: 4,
            fontSize: { xs: '28px', md: '32px' },
            color: 'white',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}
        >
          Formulario de reserva
        </Typography>
        
        {/* Resumen de la reserva */}
        {roomData?.room && roomTypeData?.room_type && fechasReserva.checkIn && fechasReserva.checkOut && (
          <Paper 
            elevation={8}
            sx={{ 
              p: 3,
              mb: 3,
              borderRadius: '16px',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#1976d2' }}>
              Resumen de tu reserva
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
                  {roomTypeData.room_type.name} - Habitación {roomData.room.room_number}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {new Date(fechasReserva.checkIn).toLocaleDateString()} - {new Date(fechasReserva.checkOut).toLocaleDateString()}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip label={`${nights} ${nights === 1 ? 'noche' : 'noches'}`} size="small" />
                  <Chip label={`${fechasReserva.adults} ${fechasReserva.adults === 1 ? 'adulto' : 'adultos'}`} size="small" />
                  {fechasReserva.children > 0 && (
                    <Chip label={`${fechasReserva.children} ${fechasReserva.children === 1 ? 'niño' : 'niños'}`} size="small" />
                  )}
                </Box>
              </Box>
              <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#1976d2' }}>
                  {formatPrice(totalCost)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total
                </Typography>
              </Box>
            </Box>
          </Paper>
        )}
        
        <Paper 
          elevation={12}
          sx={{ 
            p: { xs: 4, md: 5 },
            borderRadius: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
          }}
        >
          {/* Sección de fechas de reserva */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
              Fechas de la reserva
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr 1fr' }, gap: 2 }}>
              <TextField
                label="Fecha de entrada"
                type="date"
                value={fechasReserva.checkIn}
                onChange={(e) => handleFechaChange('checkIn', e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                required
                inputProps={{
                  min: getMexicoCityToday(),
                  max: fechasReserva.checkOut ? 
                    new Date(new Date(fechasReserva.checkOut).getTime() - 24 * 60 * 60 * 1000).toISOString().split('T')[0] : 
                    undefined
                }}
                error={!!errors.fechas}
                helperText={errors.fechas || (errors.disponibilidad ? errors.disponibilidad : 'Puede ser desde hoy en adelante')}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
              <TextField
                label="Fecha de salida"
                type="date"
                value={fechasReserva.checkOut}
                onChange={(e) => handleFechaChange('checkOut', e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                required
                inputProps={{
                  min: fechasReserva.checkIn ? 
                    new Date(new Date(fechasReserva.checkIn).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0] : 
                    new Date(new Date(getMexicoCityToday()).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                }}
                error={!!errors.fechas}
                helperText={errors.fechas || 'Debe ser posterior al check-in'}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
              <TextField
                label="Adultos"
                type="number"
                value={fechasReserva.adults}
                onChange={(e) => handleFechaChange('adults', parseInt(e.target.value) || 1)}
                inputProps={{ min: 1, max: 10 }}
                fullWidth
                required
                error={!!errors.huespedes}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
              <TextField
                label="Niños"
                type="number"
                value={fechasReserva.children}
                onChange={(e) => handleFechaChange('children', parseInt(e.target.value) || 0)}
                inputProps={{ min: 0, max: 8 }}
                fullWidth
                error={!!errors.huespedes}
                helperText={errors.huespedes}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Box>
          </Box>

          <DatosPersonales 
            formData={formData}
            onChange={handleInputChange}
            errors={errors}
          />

          {/* Sección de solicitudes especiales */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#1976d2' }}>
              Solicitudes especiales (opcional)
            </Typography>
            <TextField
              label="Solicitudes especiales"
              fullWidth
              multiline
              rows={3}
              value={reservaData.solicitudesEspeciales}
              onChange={(e) => handleReservaChange('solicitudesEspeciales', e.target.value)}
              placeholder="Ej: Habitación en piso alto, cama extra, amenidades especiales..."
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  '&:hover': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#42a5f5'
                    }
                  },
                  '&.Mui-focused': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#1976d2'
                    }
                  }
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#1976d2'
                }
              }}
            />
          </Box>

          {/* Mostrar errores generales */}
          {(errors.disponibilidad || errors.general) && (
            <Box sx={{ mt: 2 }}>
              {errors.disponibilidad && (
                <Typography color="error" variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                  {errors.disponibilidad}
                </Typography>
              )}
              {errors.general && (
                <Typography color="error" variant="body2" sx={{ mb: 1 }}>
                  {errors.general}
                </Typography>
              )}
            </Box>
          )}
          
          <SiguienteButton 
            onClick={handleSiguiente}
            disabled={!isFormValid}
          />
        </Paper>
      </div>
    </Container>
  );
}