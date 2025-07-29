'use client'
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Paper, Typography, Container, Alert, CircularProgress, Box } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useCreateBookingMutation, useCreatePaymentMutation, useUpdateRoomMutation } from '@/store/store';
import ResumenReserva from '@/components/ConfirmacionReserva/ResumenReserva';
import BotonesAccion from '@/components/ConfirmacionReserva/BotonesAccion';

interface DatosReserva {
  tipoHabitacion: string;
  fechaLlegada: string;
  fechaSalida: string;
  codigoReserva: string;
  datosPersonales?: any;
  habitacion?: any;
  fechas?: any;
  costoTotal?: number;
  metodoPago?: any;
  reservaInfo?: any;
  guestData?: any;
  roomNumber?: string;
  noches?: number;
  adults?: number;
  children?: number;
  specialRequests?: string;
}

export default function ConfirmacionReserva() {
  const router = useRouter();
  const { guest } = useSelector((state: RootState) => state.auth);
  const [createBooking, { isLoading: isCreatingBooking }] = useCreateBookingMutation();
  const [createPayment, { isLoading: isCreatingPayment }] = useCreatePaymentMutation();
  const [updateRoom] = useUpdateRoomMutation();
  
  const [datosReserva, setDatosReserva] = useState<DatosReserva>({
    tipoHabitacion: '',
    fechaLlegada: '',
    fechaSalida: '',
    codigoReserva: ''
  });
  const [reservaCreada, setReservaCreada] = useState(false);
  const [paymentCreado, setPaymentCreado] = useState(false);
  const [error, setError] = useState('');
  const [bookingId, setBookingId] = useState('');
  const [paymentId, setPaymentId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const isCreatingRef = useRef(false); // Ref para prevenir múltiples llamadas

  useEffect(() => {
    // Obtener datos de localStorage
    const datosReservaStr = localStorage.getItem('datosReserva');
    const metodoPagoStr = localStorage.getItem('metodoPago');
    
    if (datosReservaStr) {
      const datos = JSON.parse(datosReservaStr);
      const metodoPago = metodoPagoStr ? JSON.parse(metodoPagoStr) : null;
      
      // Generar código de reserva único
      const generarCodigoReserva = () => {
        const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let codigo = '';
        for (let i = 0; i < 7; i++) {
          codigo += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
        }
        return codigo;
      };

      setDatosReserva({
        tipoHabitacion: datos.habitacion?.roomTypeName || datos.habitacion?.roomType || 'Habitación',
        fechaLlegada: datos.fechas?.checkIn || '',
        fechaSalida: datos.fechas?.checkOut || '',
        codigoReserva: generarCodigoReserva(),
        datosPersonales: datos.datosPersonales,
        habitacion: datos.habitacion,
        fechas: datos.fechas,
        costoTotal: datos.costoTotal,
        metodoPago,
        reservaInfo: datos.reservaInfo,
        guestData: datos.guestData,
        roomNumber: datos.habitacion?.roomNumber || '',
        noches: datos.fechas?.nights || 0,
        adults: datos.fechas?.adults || 1,
        children: datos.fechas?.children || 0,
        specialRequests: datos.reservaInfo?.special_requests || ''
      });

      // Crear la reserva automáticamente (solo una vez)
      if (!isCreatingRef.current && guest && datos.fechas?.checkIn && datos.fechas?.checkOut) {
        console.log('Iniciando proceso de creación de reserva...');
        setIsProcessing(true);
        isCreatingRef.current = true;
        crearReserva(datos, metodoPago);
      } else if (!datos.fechas?.checkIn || !datos.fechas?.checkOut) {
        setError('Faltan datos de fechas para crear la reserva');
      } else if (!guest) {
        console.log('Esperando autenticación del guest...');
      } else if (isCreatingRef.current) {
        console.log('Ya se está procesando la reserva...');
      }
    } else {
      console.log('No se encontraron datos de reserva en localStorage');
    }
  }, [guest]); // Solo depende de guest, no de reservaCreada ni isProcessing

  const crearReserva = useCallback(async (datos: any, metodoPago: any) => {
    if (!guest) {
      setError('Usuario no autenticado');
      setIsProcessing(false);
      isCreatingRef.current = false;
      return;
    }

    console.log('Iniciando creación de reserva...');
    console.log('Estados actuales:', { reservaCreada, isProcessing, isCreatingRef: isCreatingRef.current, bookingId });

    // Verificar si ya existe un bookingId (ya se completó)
    if (bookingId) {
      console.log('Ya existe un booking ID:', bookingId);
      setReservaCreada(true);
      setIsProcessing(false);
      isCreatingRef.current = false;
      return;
    }

    console.log('Datos completos recibidos:', datos);
    console.log('Fechas:', datos.fechas);
    console.log('Habitación:', datos.habitacion);

    // Validar que tenemos todos los datos necesarios
    if (!datos.fechas?.checkIn || !datos.fechas?.checkOut || !datos.habitacion?.roomId) {
      setError('Faltan datos necesarios para crear la reserva');
      setIsProcessing(false);
      isCreatingRef.current = false;
      console.error('Datos faltantes:', {
        checkIn: datos.fechas?.checkIn,
        checkOut: datos.fechas?.checkOut,
        roomId: datos.habitacion?.roomId
      });
      return;
    }

    try {
      // Crear booking (el backend genera automáticamente el booking_id)
      const bookingData = {
        guest_id: guest.guest_id,
        room_id: datos.habitacion.roomId,
        source: 'website',
        status: 'confirmed',
        check_in: datos.fechas.checkIn,
        check_out: datos.fechas.checkOut,
        adults: datos.fechas.adults || 1,
        children: datos.fechas.children || 0,
        special_requests: datos.reservaInfo?.special_requests || ''
      };

      console.log('Creando booking con datos:', bookingData);
      const bookingResult = await createBooking(bookingData).unwrap();
      console.log('Booking creado exitosamente:', bookingResult);
      
      // El backend devuelve el booking_id generado
      const newBookingId = bookingResult.booking_id;
      setBookingId(newBookingId);

      // Actualizar estado de la habitación a ocupada ya que la reserva es confirmada
      try {
        await updateRoom({
          id: datos.habitacion.roomId,
          room: { status: 'occupied' }
        }).unwrap();
        console.log('Estado de habitación actualizado a ocupada');
      } catch (roomError) {
        console.error('Error al actualizar estado de habitación:', roomError);
        // No detenemos el flujo, solo mostramos el error en consola
      }

      // Crear payment (el backend genera automáticamente el payment_id)
      const paymentData = {
        booking_id: newBookingId,
        method: 'credit_card',
        status: 'completed',
        amount: datos.costoTotal || 0,
        details: `Pago con tarjeta ${metodoPago?.numeroTarjeta || '****-****-****-0000'}`,
        transaction_id: `TX_${Date.now()}`
      };

      console.log('Creando payment con datos:', paymentData);
      const paymentResult = await createPayment(paymentData).unwrap();
      console.log('Payment creado exitosamente:', paymentResult);

      // El backend devuelve el payment_id generado
      const newPaymentId = paymentResult.payment_id;
      setPaymentId(newPaymentId);
      setPaymentCreado(true);

      setReservaCreada(true);
      setIsProcessing(false);
      isCreatingRef.current = false;
      
      // Limpiar localStorage solo después de que todo esté creado
      localStorage.removeItem('datosReserva');
      localStorage.removeItem('metodoPago');
      
    } catch (err: any) {
      console.error('Error creando reserva o payment:', err);
      const errorMessage = err?.data?.message || err?.message || 'Error al crear la reserva';
      setError(`Error: ${errorMessage}`);
      setIsProcessing(false);
      isCreatingRef.current = false;
      
      // Log adicional para debugging
      if (err?.data?.body) {
        console.error('Detalles del error:', err.data.body);
      }
    }
  }, [guest, createBooking, createPayment, updateRoom]);

  const handleImprimir = () => {
    // Función para imprimir la confirmación
    const ventanaImpresion = window.open('', '_blank');
    if (ventanaImpresion) {
      ventanaImpresion.document.write(`
        <html>
          <head>
            <title>Confirmación de Reserva - Innaly Hotel</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h1 { color: #1976d2; }
              .codigo { font-size: 24px; font-weight: bold; letter-spacing: 2px; }
              .detalle { margin: 10px 0; }
              .total { font-size: 18px; font-weight: bold; color: #1976d2; }
            </style>
          </head>
          <body>
            <h1>Confirmación de Reserva - Innaly Hotel</h1>
            <h2>Resumen de la reserva</h2>
            <div class="detalle"><strong>Tipo de habitación:</strong> ${datosReserva.tipoHabitacion}</div>
            ${datosReserva.roomNumber ? `<div class="detalle"><strong>Número de habitación:</strong> ${datosReserva.roomNumber}</div>` : ''}
            <div class="detalle"><strong>Fecha de llegada:</strong> ${new Date(datosReserva.fechaLlegada).toLocaleDateString('es-ES')}</div>
            <div class="detalle"><strong>Fecha de salida:</strong> ${new Date(datosReserva.fechaSalida).toLocaleDateString('es-ES')}</div>
            ${datosReserva.noches ? `<div class="detalle"><strong>Duración:</strong> ${datosReserva.noches} ${datosReserva.noches === 1 ? 'noche' : 'noches'}</div>` : ''}
            <div class="detalle"><strong>Huéspedes:</strong> ${datosReserva.adults || 1} adulto${(datosReserva.adults || 1) > 1 ? 's' : ''}${datosReserva.children ? `, ${datosReserva.children} niño${datosReserva.children > 1 ? 's' : ''}` : ''}</div>
            ${datosReserva.costoTotal ? `<div class="detalle total"><strong>Total pagado:</strong> $${datosReserva.costoTotal.toFixed(2)}</div>` : ''}
            
            <h2>Datos del huésped</h2>
            ${datosReserva.datosPersonales ? `
              <div class="detalle"><strong>Nombre:</strong> ${datosReserva.datosPersonales.first_name} ${datosReserva.datosPersonales.last_name}</div>
              <div class="detalle"><strong>Email:</strong> ${datosReserva.datosPersonales.email}</div>
              ${datosReserva.datosPersonales.phone ? `<div class="detalle"><strong>Teléfono:</strong> ${datosReserva.datosPersonales.phone}</div>` : ''}
            ` : ''}
            
            ${datosReserva.specialRequests ? `
              <h2>Solicitudes especiales</h2>
              <div class="detalle">${datosReserva.specialRequests}</div>
            ` : ''}
            
            <h2>Código de reserva</h2>
            <p class="codigo">${datosReserva.codigoReserva}</p>
            
            <br>
            <p><strong>Booking ID:</strong> ${bookingId}</p>
            <p><strong>Payment ID:</strong> ${paymentId}</p>
            <br>
            <p>¡Gracias por elegir Innaly Hotel!</p>
          </body>
        </html>
      `);
      ventanaImpresion.document.close();
      ventanaImpresion.print();
    }
  };

  const handleVolverInicio = () => {
    // Navegar al inicio
    router.push('/');
  };

  const handleCrearReservaManual = () => {
    const datosReservaStr = localStorage.getItem('datosReserva');
    const metodoPagoStr = localStorage.getItem('metodoPago');
    
    if (datosReservaStr) {
      const datos = JSON.parse(datosReservaStr);
      const metodoPago = metodoPagoStr ? JSON.parse(metodoPagoStr) : null;
      
      isCreatingRef.current = false; // Reset el flag
      setIsProcessing(false);
      setReservaCreada(false);
      
      crearReserva(datos, metodoPago);
    }
  };

  // Mostrar loading mientras se crea la reserva
  if ((isCreatingBooking || isCreatingPayment) && !reservaCreada) {
    return (
      <Container maxWidth="sm" className="py-12">
        <div className="min-h-[70vh] flex flex-col justify-center items-center">
          <CircularProgress size={60} sx={{ color: 'white', mb: 3 }} />
          <Typography variant="h5" sx={{ color: 'white', textAlign: 'center', mb: 2 }}>
            Procesando tu reserva...
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', textAlign: 'center' }}>
            Por favor espera mientras confirmamos tu reserva y procesamos el pago.
          </Typography>
        </div>
      </Container>
    );
  }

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
          {reservaCreada ? '¡Reserva Confirmada!' : 'Confirmación de Reserva'}
        </Typography>

        {error && (
          <Alert 
            severity="error" 
            sx={{ mb: 3, borderRadius: '12px' }}
          >
            {error}
          </Alert>
        )}

        {!reservaCreada && !isProcessing && !isCreatingRef.current && (
          <Alert 
            severity="info" 
            sx={{ mb: 3, borderRadius: '12px' }}
            action={
              <button
                onClick={handleCrearReservaManual}
                style={{
                  backgroundColor: '#1976d2',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Crear Reserva
              </button>
            }
          >
            La reserva no se ha creado automáticamente. Haz clic en "Crear Reserva" para continuar.
          </Alert>
        )}

        {reservaCreada && paymentCreado && (
          <Alert 
            severity="success" 
            sx={{ mb: 3, borderRadius: '12px' }}
          >
            ¡Tu reserva ha sido creada exitosamente! 
            <br />Booking ID: {bookingId}
            <br />Payment ID: {paymentId}
          </Alert>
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
          <ResumenReserva 
            datosReserva={datosReserva}
          />
          
          <BotonesAccion 
            onImprimir={handleImprimir}
            onGuardar={handleVolverInicio}
          />
        </Paper>
      </div>
    </Container>
  );
}
