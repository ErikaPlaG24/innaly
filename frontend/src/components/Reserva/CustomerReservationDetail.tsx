'use client'
import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useGetBookingByIdQuery, useGetRoomByIdQuery, useGetRoomTypeByIdQuery } from '@/store/store';
import { 
  Receipt, 
  Hotel, 
  CalendarToday, 
  Person, 
  Payment, 
  CheckCircle,
  ArrowBack
} from '@mui/icons-material';
import { Alert, CircularProgress } from '@mui/material';

interface Booking {
  booking_id: string;
  guest_id: string;
  room_id: string;
  source: string;
  status: string;
  check_in: string;
  check_out: string;
  adults: number;
  children: number;
  special_requests?: string;
  created_at: string;
  updated_at: string;
}

export default function CustomerReservationDetail() {
  const params = useParams();
  const { guest } = useSelector((state: RootState) => state.auth);
  const bookingId = params?.id as string;

  // Obtener datos de la reserva
  const { 
    data: bookingRawData, 
    isLoading: bookingLoading, 
    error: bookingError 
  } = useGetBookingByIdQuery(bookingId || '', {
    skip: !bookingId
  });

  // Procesar los datos de booking para manejar estructura envuelta
  const bookingData = bookingRawData?.booking || bookingRawData;

  // Obtener datos de la habitación
  const { 
    data: roomData, 
    isLoading: roomLoading 
  } = useGetRoomByIdQuery(bookingData?.room_id || '', {
    skip: !bookingData?.room_id
  });

  // Obtener tipo de habitación
  const { 
    data: roomTypeData, 
    isLoading: roomTypeLoading 
  } = useGetRoomTypeByIdQuery(roomData?.room?.room_type_id || '', {
    skip: !roomData?.room?.room_type_id
  });

  // Función para normalizar el estado
  const normalizeStatus = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 'Confirmada';
      case 'pending':
        return 'Pendiente';
      case 'cancelled':
        return 'Cancelada';
      case 'completed':
        return 'Completada';
      default:
        return 'Pendiente';
    }
  };

  // Función para formatear fechas
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Calcular noches
  const calculateNights = (checkIn: string, checkOut: string) => {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    return Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
  };

  const getStatusColor = (status: string) => {
    const normalizedStatus = normalizeStatus(status);
    switch (normalizedStatus) {
      case 'Confirmada':
        return 'bg-green-500 text-white';
      case 'Pendiente':
        return 'bg-yellow-500 text-white';
      case 'Cancelada':
        return 'bg-red-500 text-white';
      case 'Completada':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  // Mostrar loading
  if (bookingLoading || roomLoading || roomTypeLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-16">
            <CircularProgress sx={{ color: 'white', mb: 3 }} size={60} />
            <h3 className="text-2xl font-bold text-white mb-4">
              Cargando detalles de la reserva...
            </h3>
          </div>
        </div>
      </div>
    );
  }

  // Mostrar error
  if (bookingError || !bookingRawData) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-16">
            <Alert severity="error" sx={{ mb: 4, borderRadius: '12px' }}>
              No se pudo cargar la información de la reserva.
            </Alert>
            <Link 
              href="/customer/mis-reservas"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              <ArrowBack />
              Volver a mis reservas
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Verificar autorización
  if (guest?.guest_id !== bookingData.guest_id) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-16">
            <Alert severity="warning" sx={{ mb: 4, borderRadius: '12px' }}>
              No tienes autorización para ver esta reserva.
            </Alert>
            <Link 
              href="/customer/mis-reservas"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              <ArrowBack />
              Volver a mis reservas
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const nights = calculateNights(bookingData.check_in, bookingData.check_out);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-blue-200 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span className="mx-2">›</span>
          <span className="text-white">Mi Reserva</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Detalles de tu Reserva
          </h1>
          <div className="flex justify-center items-center gap-4 text-blue-100">
            <span className="bg-blue-600/30 px-4 py-2 rounded-full">#{bookingData.booking_id}</span>
            <span className={`px-4 py-2 rounded-full font-medium ${getStatusColor(bookingData.status)}`}>
              {normalizeStatus(bookingData.status)}
            </span>
          </div>
        </div>

        <div className="space-y-8">
          {/* Información de la reserva */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Receipt className="text-blue-300" fontSize="large" />
              Información de la Reserva
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-blue-200 text-sm">Código de reserva</label>
                <p className="text-white font-mono text-lg">#{bookingData.booking_id}</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Fecha de creación</label>
                <p className="text-white text-lg">{formatDate(bookingData.created_at)}</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Estado</label>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(bookingData.status)}`}>
                  {normalizeStatus(bookingData.status)}
                </span>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Origen</label>
                <p className="text-white text-lg">{bookingData.source === 'website' ? 'Sitio web' : bookingData.source}</p>
              </div>
            </div>
          </div>

          {/* Detalles de la habitación */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Hotel className="text-blue-300" fontSize="large" />
              Habitación Reservada
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <label className="text-blue-200 text-sm">Tipo de habitación</label>
                  <p className="text-white text-xl font-semibold">
                    {roomTypeData?.room_type?.name || 'Habitación'}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-blue-200 text-sm">Número</label>
                    <p className="text-white text-lg">#{roomData?.room?.room_number || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="text-blue-200 text-sm">Capacidad</label>
                    <p className="text-white text-lg">
                      {roomTypeData?.room_type?.capacity || 'N/A'} huéspedes
                    </p>
                  </div>
                </div>
                <div>
                  <label className="text-blue-200 text-sm">Amenidades</label>
                  <p className="text-white text-lg">
                    {roomTypeData?.room_type?.amenities || 'No especificadas'}
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-blue-200 text-sm">Precio base por noche</label>
                  <p className="text-white text-2xl font-bold">
                    ${roomTypeData?.room_type?.base_price || 0}
                  </p>
                </div>
                <div>
                  <label className="text-blue-200 text-sm">Huéspedes</label>
                  <p className="text-white text-lg">
                    {bookingData.adults} adulto{bookingData.adults > 1 ? 's' : ''}
                    {bookingData.children > 0 && `, ${bookingData.children} niño${bookingData.children > 1 ? 's' : ''}`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Fechas de estadía */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <CalendarToday className="text-blue-300" fontSize="large" />
              Fechas de Estadía
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <label className="text-blue-200 text-sm">Check-in</label>
                <p className="text-white text-xl font-semibold">{formatDate(bookingData.check_in)}</p>
                <p className="text-blue-200">15:00</p>
              </div>
              <div className="text-center">
                <label className="text-blue-200 text-sm">Check-out</label>
                <p className="text-white text-xl font-semibold">{formatDate(bookingData.check_out)}</p>
                <p className="text-blue-200">12:00</p>
              </div>
              <div className="text-center">
                <label className="text-blue-200 text-sm">Duración</label>
                <p className="text-white text-xl font-semibold">{nights} noches</p>
                <p className="text-blue-200">estancia</p>
              </div>
            </div>
          </div>

          {/* Información del huésped */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Person className="text-blue-300" fontSize="large" />
              Información del Huésped
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-blue-200 text-sm">Nombre completo</label>
                <p className="text-white text-lg">
                  {guest?.first_name} {guest?.last_name}
                </p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Correo electrónico</label>
                <p className="text-white text-lg">{guest?.email}</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Teléfono</label>
                <p className="text-white text-lg">{guest?.phone || 'No especificado'}</p>
              </div>
              {bookingData.special_requests && (
                <div className="md:col-span-2">
                  <label className="text-blue-200 text-sm">Solicitudes especiales</label>
                  <p className="text-white text-lg">{bookingData.special_requests}</p>
                </div>
              )}
            </div>
          </div>

          {/* Información de la reserva (resumen) */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Payment className="text-blue-300" fontSize="large" />
              Información de Pago
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-blue-200 text-sm">Estado de reserva</label>
                <p className="text-white text-lg">{normalizeStatus(bookingData.status)}</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Precio estimado por noche</label>
                <p className="text-white text-lg">
                  ${roomTypeData?.room_type?.base_price || 0}
                </p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Duración</label>
                <p className="text-white text-lg">{nights} noches</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Total estimado</label>
                <p className="text-white text-xl font-bold">
                  ${((roomTypeData?.room_type?.base_price || 0) * nights).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Política de cancelación */}
            <div className="mt-6 p-4 bg-blue-600/20 rounded-lg border border-blue-400/30">
              <h4 className="text-white font-semibold mb-2">Política de Cancelación</h4>
              <p className="text-blue-100 text-sm">
                Reembolso completo hasta 7 días antes del check-in. 
                Para cancelaciones dentro de este período, se aplicarán cargos según nuestras políticas.
              </p>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/customer/mis-reservas"
              className="inline-flex items-center justify-center gap-2 text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              <ArrowBack />
              Volver a mis reservas
            </Link>
            <Link 
              href="/customer/rooms"
              className="text-center bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300 border border-white/30"
            >
              Ver otras habitaciones
            </Link>
            {normalizeStatus(bookingData.status) === 'Confirmada' && (
              <button className="bg-red-600/20 hover:bg-red-600/30 text-red-300 font-medium py-3 px-8 rounded-lg transition-colors duration-300 border border-red-400/30">
                Cancelar reserva
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
