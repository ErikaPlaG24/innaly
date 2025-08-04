'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
  Typography,
  Stack,
  Alert,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import { 
  useCreateBookingMutation, 
  useUpdateBookingMutation,
  useUpdateRoomMutation,
  useCreatePaymentMutation,
  useGetAllGuestsQuery,
  useGetAllRoomsQuery,
  useGetAllRoomTypesQuery,
  useGetAllBookingsQuery
} from '@/store/store';
import {
  isRoomAvailableForDates,
  getNextRoomStatus,
  calculateBookingCost,
  getAvailableRooms,
  getConflictingBookings
} from '@/utils/hotelLogic';
import { validateReservationDates, validateGuests, getMexicoCityToday } from '@/utils/validations';

interface BookingFormModalProps {
  open: boolean;
  onClose: () => void;
  booking?: any; // Si existe, es edición; si no, es creación
  mode: 'create' | 'edit';
}

const BookingFormModal: React.FC<BookingFormModalProps> = ({
  open,
  onClose,
  booking,
  mode
}) => {
  const [createBooking, { isLoading: isCreating }] = useCreateBookingMutation();
  const [updateBooking, { isLoading: isUpdating }] = useUpdateBookingMutation();
  const [updateRoom] = useUpdateRoomMutation();
  const [createPayment] = useCreatePaymentMutation();
  const { data: guestsData } = useGetAllGuestsQuery();
  const { data: roomsData } = useGetAllRoomsQuery();
  const { data: roomTypesData } = useGetAllRoomTypesQuery();
  const { data: bookingsData } = useGetAllBookingsQuery();

  // Procesar datos
  const guestsArray = guestsData?.guests || [];
  const roomsArray = roomsData?.rooms || [];
  const roomTypesArray = roomTypesData?.room_types || [];
  const bookingsArray = bookingsData?.bookings || [];

  // Crear mapa de tipos de habitación para búsqueda rápida
  const roomTypesMap = roomTypesArray.reduce((acc: any, roomType: any) => {
    acc[roomType.room_type_id] = roomType;
    return acc;
  }, {});

  const [formData, setFormData] = useState({
    guest_id: '',
    room_id: '',
    source: 'website',
    status: 'pending',
    check_in: '',
    check_out: '',
    adults: 1,
    children: 0,
    special_requests: ''
  });

  const [paymentData, setPaymentData] = useState({
    create_payment: false,
    method: 'credit_card',
    payment_status: 'pending',
    amount: 0,
    details: '',
    transaction_id: ''
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (mode === 'edit' && booking) {
      setFormData({
        guest_id: booking.guest_id || '',
        room_id: booking.room_id || '',
        source: booking.source || 'website',
        status: booking.status || 'pending',
        check_in: booking.check_in || '',
        check_out: booking.check_out || '',
        adults: booking.adults || 1,
        children: booking.children || 0,
        special_requests: booking.special_requests || ''
      });
      // En modo edición, no mostramos opción de crear pago
      setPaymentData({
        create_payment: false,
        method: 'credit_card',
        payment_status: 'pending',
        amount: 0,
        details: '',
        transaction_id: ''
      });
    } else {
      // Reset form for creation
      setFormData({
        guest_id: '',
        room_id: '',
        source: 'website',
        status: 'pending',
        check_in: '',
        check_out: '',
        adults: 1,
        children: 0,
        special_requests: ''
      });
      // Reset payment data for creation
      setPaymentData({
        create_payment: false,
        method: 'credit_card',
        payment_status: 'pending',
        amount: 0,
        details: '',
        transaction_id: ''
      });
    }
    setError('');
  }, [mode, booking, open]);

  const handleSubmit = async () => {
    try {
      setError('');
      
      if (!formData.guest_id || !formData.room_id || !formData.check_in || !formData.check_out) {
        setError('Por favor complete todos los campos obligatorios');
        return;
      }

      // Validar fechas
      const dateValidation = validateReservationDates(
        formData.check_in, 
        formData.check_out, 
        mode === 'edit'
      );
      if (!dateValidation.isValid) {
        setError(dateValidation.message!);
        return;
      }

      // Obtener información de la habitación seleccionada
      const selectedRoom = roomsArray.find((room: any) => room.room_id === formData.room_id);
      if (!selectedRoom) {
        setError('Habitación no encontrada');
        return;
      }

      const roomType = roomTypesMap[selectedRoom.room_type_id];
      if (!roomType) {
        setError('Tipo de habitación no encontrado');
        return;
      }

      // Validar número de huéspedes
      const guestsValidation = validateGuests(
        formData.adults, 
        formData.children, 
        roomType.capacity
      );
      if (!guestsValidation.isValid) {
        setError(guestsValidation.message!);
        return;
      }

      // Verificar disponibilidad de la habitación con validación más robusta
      const conflictingBookings = getConflictingBookings(
        formData.room_id,
        formData.check_in,
        formData.check_out,
        bookingsArray,
        mode === 'edit' ? booking?.booking_id : undefined
      );

      if (conflictingBookings.length > 0) {
        const conflictDetails = conflictingBookings.map(b => 
          `Reserva ${b.booking_id.slice(-8)} (${new Date(b.check_in).toLocaleDateString()} - ${new Date(b.check_out).toLocaleDateString()})`
        ).join(', ');
        setError(`La habitación no está disponible para las fechas seleccionadas. Conflictos con: ${conflictDetails}`);
        return;
      }

      if (mode === 'create') {
        // Crear la reserva
        const newBooking = await createBooking(formData).unwrap();
        console.log('Reserva creada exitosamente');
        
        // Crear pago si se solicitó
        if (paymentData.create_payment && newBooking?.booking_id) {
          try {
            const paymentFormData = {
              booking_id: newBooking.booking_id,
              method: paymentData.method,
              status: paymentData.payment_status,
              amount: paymentData.amount || 0,
              details: paymentData.details,
              transaction_id: paymentData.transaction_id
            };
            
            await createPayment(paymentFormData).unwrap();
            console.log('Pago creado exitosamente');
          } catch (paymentError) {
            console.error('Error al crear pago:', paymentError);
            // Mostrar advertencia pero no fallar la creación de la reserva
            setError('Reserva creada exitosamente, pero hubo un error al crear el pago. Puede crearlo manualmente desde la sección de pagos.');
          }
        }
        
        // Si la reserva es confirmada, actualizar el estado de la habitación a ocupada
        if (formData.status === 'confirmed') {
          try {
            await updateRoom({
              id: formData.room_id,
              room: { status: 'occupied' }
            }).unwrap();
            console.log('Estado de habitación actualizado a ocupada');
          } catch (roomError) {
            console.error('Error al actualizar estado de habitación:', roomError);
            // No detenemos el flujo, solo mostramos el error en consola
          }
        }
      } else {
        const oldStatus = booking.status;
        const oldRoomId = booking.room_id;
        
        // Actualizar la reserva
        await updateBooking({ id: booking.booking_id, booking: formData }).unwrap();
        console.log('Reserva actualizada exitosamente');
        
        // Lógica para actualizar estados de habitaciones en edición
        if (oldStatus !== formData.status || oldRoomId !== formData.room_id) {
          try {
            // Si cambió de habitación, liberar la anterior
            if (oldRoomId !== formData.room_id && (oldStatus === 'confirmed' || oldStatus === 'completed')) {
              await updateRoom({
                id: oldRoomId,
                room: { status: 'available' }
              }).unwrap();
              console.log('Habitación anterior liberada');
            }
            
            // Actualizar estado según el nuevo status de reserva
            let newRoomStatus = 'available';
            if (formData.status === 'confirmed') {
              newRoomStatus = 'occupied';
            } else if (formData.status === 'completed') {
              newRoomStatus = 'cleaning';
            } else if (formData.status === 'cancelled' || formData.status === 'no_show') {
              newRoomStatus = 'available';
            }
            
            if (newRoomStatus !== 'available' || oldStatus === 'confirmed') {
              await updateRoom({
                id: formData.room_id,
                room: { status: newRoomStatus }
              }).unwrap();
              console.log(`Estado de habitación actualizado a ${newRoomStatus}`);
            }
          } catch (roomError) {
            console.error('Error al actualizar estado de habitación:', roomError);
          }
        }
      }
      
      onClose();
    } catch (error: any) {
      console.error('Error al guardar reserva:', error);
      if (error?.data?.detail?.includes('conflict') || error?.data?.detail?.includes('overlap')) {
        setError('La habitación no está disponible para las fechas seleccionadas');
      } else if (error?.data?.detail?.includes('guest')) {
        setError('Error con los datos del huésped');
      } else {
        setError('Error al guardar la reserva. Por favor intente nuevamente.');
      }
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Limpiar errores cuando el usuario modifique campos relevantes
    if ((field === 'check_in' || field === 'check_out' || field === 'room_id') && error) {
      setError('');
    }
  };

  const handlePaymentChange = (field: string, value: any) => {
    setPaymentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Calcular el monto del pago automáticamente basado en la habitación seleccionada
  useEffect(() => {
    if (formData.room_id && formData.check_in && formData.check_out && paymentData.create_payment) {
      const selectedRoom = roomsArray.find((room: any) => room.room_id === formData.room_id);
      if (selectedRoom) {
        const roomType = roomTypesMap[selectedRoom.room_type_id];
        if (roomType) {
          const calculatedCost = calculateBookingCost(
            roomType,
            formData.check_in,
            formData.check_out,
            formData.adults,
            formData.children
          );
          setPaymentData(prev => ({
            ...prev,
            amount: calculatedCost
          }));
        }
      }
    }
  }, [formData.room_id, formData.check_in, formData.check_out, formData.adults, formData.children, paymentData.create_payment]);

  // Validar fechas y disponibilidad en tiempo real
  useEffect(() => {
    if (formData.check_in && formData.check_out && formData.room_id) {
      // Validar fechas
      const dateValidation = validateReservationDates(
        formData.check_in, 
        formData.check_out, 
        mode === 'edit'
      );
      
      if (!dateValidation.isValid) {
        setError(dateValidation.message!);
        return;
      }

      // Verificar disponibilidad de la habitación
      const selectedRoom = roomsArray.find((room: any) => room.room_id === formData.room_id);
      if (selectedRoom) {
        const isAvailable = isRoomAvailableForDates(
          selectedRoom,
          formData.check_in,
          formData.check_out,
          bookingsArray,
          mode === 'edit' ? booking?.booking_id : undefined
        );

        if (!isAvailable) {
          setError('La habitación seleccionada no está disponible para las fechas especificadas');
        } else {
          // Solo limpiar error si es por disponibilidad
          if (error.includes('disponible')) {
            setError('');
          }
        }
      }
    }
  }, [formData.check_in, formData.check_out, formData.room_id, roomsArray, bookingsArray, mode, booking?.booking_id, error]);

  const sourceOptions = [
    { value: 'website', label: 'Sitio Web' },
    { value: 'reception', label: 'Recepción' },
    { value: 'mobile', label: 'Móvil' }
  ];

  const statusOptions = [
    { value: 'pending', label: 'Pendiente' },
    { value: 'confirmed', label: 'Confirmada' },
    { value: 'cancelled', label: 'Cancelada' },
    { value: 'completed', label: 'Completada' },
    { value: 'no_show', label: 'No se presentó' }
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ backgroundColor: '#2196f3', color: 'white' }}>
        <Typography variant="h6" component="div">
          {mode === 'create' ? 'Nueva Reserva' : 'Editar Reserva'}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        <Stack spacing={3}>
          {error && (
            <Alert severity="error" onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {/* Información del huésped y habitación */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              select
              label="Huésped *"
              value={formData.guest_id}
              onChange={(e) => handleChange('guest_id', e.target.value)}
              fullWidth
              required
            >
              <MenuItem value="">Seleccionar huésped</MenuItem>
              {guestsArray.map((guest: any) => (
                <MenuItem key={guest.guest_id} value={guest.guest_id}>
                  {guest.first_name} {guest.last_name} ({guest.email})
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Habitación *"
              value={formData.room_id}
              onChange={(e) => handleChange('room_id', e.target.value)}
              fullWidth
              required
              helperText="Solo se muestran habitaciones disponibles"
            >
              <MenuItem value="">Seleccionar habitación</MenuItem>
              {/* Filtrar habitaciones disponibles para las fechas seleccionadas */}
              {(() => {
                let availableRooms = roomsArray;
                
                // Si hay fechas seleccionadas, filtrar por disponibilidad
                if (formData.check_in && formData.check_out) {
                  const excludeBookingId = mode === 'edit' ? booking?.booking_id : undefined;
                  availableRooms = getAvailableRooms(
                    roomsArray,
                    bookingsArray,
                    formData.check_in,
                    formData.check_out,
                    excludeBookingId
                  );
                  
                  // En modo editar, siempre incluir la habitación actual
                  if (mode === 'edit' && formData.room_id) {
                    const currentRoom = roomsArray.find(r => r.room_id === formData.room_id);
                    if (currentRoom && !availableRooms.find(r => r.room_id === formData.room_id)) {
                      availableRooms = [...availableRooms, currentRoom];
                    }
                  }
                } else {
                  // Sin fechas, mostrar solo habitaciones disponibles o la actual
                  availableRooms = roomsArray.filter((room: any) => 
                    room.status === 'available' || room.room_id === formData.room_id
                  );
                }

                return availableRooms.map((room: any) => {
                  const roomType = roomTypesMap[room.room_type_id];
                  const isCurrentSelection = room.room_id === formData.room_id;
                  const isAvailableForDates = formData.check_in && formData.check_out ? 
                    isRoomAvailableForDates(
                      room,
                      formData.check_in,
                      formData.check_out,
                      bookingsArray,
                      mode === 'edit' ? booking?.booking_id : undefined
                    ) : true;

                  return (
                    <MenuItem 
                      key={room.room_id} 
                      value={room.room_id}
                      disabled={!isAvailableForDates && !isCurrentSelection}
                    >
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                          Habitación {room.room_number} - Piso {room.floor}
                          {!isAvailableForDates && !isCurrentSelection && ' (No disponible)'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {roomType ? `${roomType.name} • ` : ''}
                          {roomType?.capacity ? `Máx: ${roomType.capacity} huéspedes • ` : ''}
                          {roomType?.base_price 
                            ? `${new Intl.NumberFormat('es-MX', {
                                style: 'currency',
                                currency: 'MXN'
                              }).format(roomType.base_price)}/noche`
                            : 'Precio no disponible'
                          }
                        </Typography>
                      </Box>
                    </MenuItem>
                  );
                });
              })()}
            </TextField>
          </Box>

          {/* Fechas */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              type="date"
              label="Check-in *"
              value={formData.check_in}
              onChange={(e) => handleChange('check_in', e.target.value)}
              fullWidth
              required
              InputLabelProps={{ shrink: true }}
              inputProps={{
                min: mode === 'create' ? getMexicoCityToday() : undefined,
                max: formData.check_out ? 
                  new Date(new Date(formData.check_out).getTime() - 24 * 60 * 60 * 1000).toISOString().split('T')[0] : 
                  undefined
              }}
              error={!!(error && error.includes('check-in'))}
              helperText={error && error.includes('check-in') ? error : (mode === 'create' ? 'Puede ser desde hoy en adelante' : '')}
            />
            <TextField
              type="date"
              label="Check-out *"
              value={formData.check_out}
              onChange={(e) => handleChange('check_out', e.target.value)}
              fullWidth
              required
              InputLabelProps={{ shrink: true }}
              inputProps={{
                min: formData.check_in ? 
                  new Date(new Date(formData.check_in).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0] : 
                  new Date(new Date(getMexicoCityToday()).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
              }}
              error={!!(error && error.includes('check-out'))}
              helperText={error && error.includes('check-out') ? error : 'Debe ser posterior al check-in'}
            />
          </Box>

          {/* Huéspedes */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              type="number"
              label="Adultos"
              value={formData.adults}
              onChange={(e) => handleChange('adults', parseInt(e.target.value) || 0)}
              fullWidth
              inputProps={{ min: 1, max: 10 }}
            />
            <TextField
              type="number"
              label="Niños"
              value={formData.children}
              onChange={(e) => handleChange('children', parseInt(e.target.value) || 0)}
              fullWidth
              inputProps={{ min: 0, max: 10 }}
            />
          </Box>

          {/* Estado y fuente */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              select
              label="Fuente"
              value={formData.source}
              onChange={(e) => handleChange('source', e.target.value)}
              fullWidth
            >
              {sourceOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Estado"
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              fullWidth
            >
              {statusOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          {/* Sección de Pago - Solo en modo creación */}
          {mode === 'create' && (
            <Box sx={{ 
              border: '1px solid #e0e0e0', 
              borderRadius: 2, 
              p: 2, 
              backgroundColor: '#f8f9fa' 
            }}>
              <Typography variant="h6" sx={{ mb: 2, color: '#1976d2' }}>
                Información de Pago
              </Typography>
              
              <FormControlLabel
                control={
                  <Checkbox
                    checked={paymentData.create_payment}
                    onChange={(e) => handlePaymentChange('create_payment', e.target.checked)}
                    sx={{
                      color: '#1976d2',
                      '&.Mui-checked': {
                        color: '#1976d2'
                      }
                    }}
                  />
                }
                label="Crear pago asociado a esta reserva"
                sx={{ mb: 2 }}
              />

              {paymentData.create_payment && (
                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                      select
                      label="Método de Pago"
                      value={paymentData.method}
                      onChange={(e) => handlePaymentChange('method', e.target.value)}
                      sx={{ flex: 1 }}
                    >
                      <MenuItem value="credit_card">Tarjeta de Crédito</MenuItem>
                      <MenuItem value="debit_card">Tarjeta de Débito</MenuItem>
                      <MenuItem value="paypal">PayPal</MenuItem>
                      <MenuItem value="transfer">Transferencia</MenuItem>
                      <MenuItem value="cash">Efectivo</MenuItem>
                    </TextField>

                    <TextField
                      select
                      label="Estado del Pago"
                      value={paymentData.payment_status}
                      onChange={(e) => handlePaymentChange('payment_status', e.target.value)}
                      sx={{ flex: 1 }}
                    >
                      <MenuItem value="pending">Pendiente</MenuItem>
                      <MenuItem value="completed">Completado</MenuItem>
                      <MenuItem value="failed">Fallido</MenuItem>
                    </TextField>
                  </Box>

                  <TextField
                    label="Monto"
                    type="number"
                    value={paymentData.amount}
                    onChange={(e) => handlePaymentChange('amount', parseFloat(e.target.value) || 0)}
                    InputProps={{
                      startAdornment: <Typography sx={{ mr: 1 }}>$</Typography>,
                      endAdornment: <Typography sx={{ ml: 1 }}>MXN</Typography>
                    }}
                    inputProps={{ min: 0, step: 0.01 }}
                    helperText="Se calcula automáticamente basado en la habitación y fechas seleccionadas"
                  />

                  <TextField
                    label="ID de Transacción"
                    value={paymentData.transaction_id}
                    onChange={(e) => handlePaymentChange('transaction_id', e.target.value)}
                    placeholder="Ej: TX123456789"
                  />

                  <TextField
                    label="Detalles del Pago"
                    value={paymentData.details}
                    onChange={(e) => handlePaymentChange('details', e.target.value)}
                    multiline
                    rows={2}
                    placeholder="Ej: Visa terminada en 4242, autorización 123456"
                  />
                </Stack>
              )}
            </Box>
          )}

          {/* Solicitudes especiales */}
          <TextField
            label="Solicitudes Especiales"
            value={formData.special_requests}
            onChange={(e) => handleChange('special_requests', e.target.value)}
            fullWidth
            multiline
            rows={3}
            placeholder="Ej: Cama extra, late check-in, habitación en piso alto..."
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} variant="outlined">
          Cancelar
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained"
          disabled={isCreating || isUpdating}
        >
          {isCreating || isUpdating ? 'Guardando...' : (mode === 'create' ? 'Crear Reserva' : 'Actualizar Reserva')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BookingFormModal;