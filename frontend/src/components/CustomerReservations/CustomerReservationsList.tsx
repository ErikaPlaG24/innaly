'use client'
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useGetBookingsByGuestQuery, useGetRoomByIdQuery, useGetRoomTypeByIdQuery, useCancelBookingMutation, useUpdateRoomMutation } from '@/store/store';
import { 
  Hotel, 
  CalendarToday, 
  Person,
  AttachMoney,
  Visibility,
  CheckCircle,
  Schedule,
  Cancel as CancelIcon
} from '@mui/icons-material';
import { Alert, CircularProgress, Dialog, DialogTitle, DialogContent, DialogActions, Button, Snackbar } from '@mui/material';

interface Reservation {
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

interface BookingsResponse {
  bookings: Reservation[];
}

interface ReservationWithDetails extends Reservation {
  roomType?: string;
  roomNumber?: string;
  nights?: number;
  total?: number;
}

export default function CustomerReservationsList() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [cancellingBookingId, setCancellingBookingId] = useState<string | null>(null);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const { guest } = useSelector((state: RootState) => state.auth);
  
  // Obtener las reservas del guest logueado
  const { 
    data: bookingsData, 
    isLoading, 
    error 
  } = useGetBookingsByGuestQuery(guest?.guest_id || '', {
    skip: !guest?.guest_id
  });

  // Hook para cancelar reserva
  const [cancelBooking, { isLoading: isCancelling }] = useCancelBookingMutation();
  const [updateRoom] = useUpdateRoomMutation();

  // Función auxiliar para obtener detalles de habitación
  const useRoomDetails = (roomId: string) => {
    const { data: roomData } = useGetRoomByIdQuery(roomId || '', { skip: !roomId });
    const { data: roomTypeData } = useGetRoomTypeByIdQuery(
      roomData?.room?.room_type_id || '', 
      { skip: !roomData?.room?.room_type_id }
    );
    return { roomData, roomTypeData };
  };

  // Procesar las reservas para añadir detalles de habitación
  const processedReservations: ReservationWithDetails[] = useMemo(() => {
    // Manejar tanto el formato array directo como el formato objeto con bookings
    const bookings = bookingsData?.bookings || bookingsData || [];
    if (!Array.isArray(bookings)) return [];
    
    return bookings.map((booking: Reservation) => {
      const checkInDate = new Date(booking.check_in);
      const checkOutDate = new Date(booking.check_out);
      const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
      
      return {
        ...booking,
        nights,
        total: 0 // Se puede calcular con base de datos de payments o room_types
      };
    });
  }, [bookingsData]);

  const filteredReservations = selectedFilter === 'all' 
    ? processedReservations 
    : processedReservations.filter(reservation => {
        const normalizedStatus = normalizeStatus(reservation.status).toLowerCase();
        return normalizedStatus === selectedFilter;
      });

  // Función para normalizar el estado del backend al formato de la UI
  const normalizeStatus = (status: string) => {
    switch (status.toLowerCase()) {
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

  const filters = [
    { id: 'all', label: 'Todas las reservas' },
    { id: 'confirmada', label: 'Confirmadas' },
    { id: 'pendiente', label: 'Pendientes' },
    { id: 'completada', label: 'Completadas' },
    { id: 'cancelada', label: 'Canceladas' },
  ];

  const getStatusColor = (status: string) => {
    const normalizedStatus = normalizeStatus(status);
    switch (normalizedStatus) {
      case 'Confirmada':
        return 'bg-green-500 text-white';
      case 'Pendiente':
        return 'bg-yellow-500 text-white';
      case 'Completada':
        return 'bg-blue-500 text-white';
      case 'Cancelada':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    const normalizedStatus = normalizeStatus(status);
    switch (normalizedStatus) {
      case 'Confirmada':
        return <CheckCircle className="w-4 h-4" />;
      case 'Pendiente':
        return <Schedule className="w-4 h-4" />;
      case 'Completada':
        return <CheckCircle className="w-4 h-4" />;
      case 'Cancelada':
        return <CancelIcon className="w-4 h-4" />;
      default:
        return <Schedule className="w-4 h-4" />;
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

  // Función para manejar la cancelación de reserva
  const handleCancelBooking = async (bookingId: string) => {
    setBookingToCancel(bookingId);
    setShowCancelDialog(true);
  };

  // Función para confirmar la cancelación
  const confirmCancelBooking = async () => {
    if (!bookingToCancel) return;

    try {
      setCancellingBookingId(bookingToCancel);
      setShowCancelDialog(false);
      
      // Obtener la reserva para saber qué habitación liberar
      const reservationToCancel = processedReservations.find(r => r.booking_id === bookingToCancel);
      
      await cancelBooking(bookingToCancel).unwrap();
      
      // Liberar la habitación (cambiar estado a disponible)
      if (reservationToCancel?.room_id) {
        try {
          await updateRoom({
            id: reservationToCancel.room_id,
            room: { status: 'available' }
          }).unwrap();
          console.log('Habitación liberada (estado cambiado a disponible)');
        } catch (roomError) {
          console.error('Error al liberar habitación:', roomError);
          // No detenemos el flujo, la cancelación ya se completó
        }
      }
      
      setSnackbar({ 
        open: true, 
        message: 'Reserva cancelada exitosamente y habitación liberada', 
        severity: 'success' 
      });
    } catch (error) {
      console.error('Error al cancelar la reserva:', error);
      setSnackbar({ 
        open: true, 
        message: 'Error al cancelar la reserva. Por favor intenta de nuevo.', 
        severity: 'error' 
      });
    } finally {
      setCancellingBookingId(null);
      setBookingToCancel(null);
    }
  };

  // Función para cerrar el diálogo de cancelación
  const handleCloseCancelDialog = () => {
    setShowCancelDialog(false);
    setBookingToCancel(null);
  };

  // Función para cerrar el snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Componente para mostrar detalles de habitación
  const RoomDetails = ({ roomId }: { roomId: string }) => {
    const { data: roomData } = useGetRoomByIdQuery(roomId);
    const { data: roomTypeData } = useGetRoomTypeByIdQuery(
      roomData?.room?.room_type_id || '', 
      { skip: !roomData?.room?.room_type_id }
    );

    return (
      <>
        <span className="text-white font-semibold">
          {roomTypeData?.room_type?.name || 'Habitación'}
        </span>
        <p className="text-blue-200 ml-6">
          Habitación #{roomData?.room?.room_number || 'N/A'}
        </p>
      </>
    );
  };

  // Mostrar loading
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-16">
            <CircularProgress sx={{ color: 'white', mb: 3 }} size={60} />
            <h3 className="text-2xl font-bold text-white mb-4">
              Cargando tus reservas...
            </h3>
            <p className="text-blue-200">
              Por favor espera mientras obtenemos tu información
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Mostrar error
  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-16">
            <Alert severity="error" sx={{ mb: 4, borderRadius: '12px' }}>
              Error al cargar las reservas. Por favor intenta de nuevo.
            </Alert>
            <Link 
              href="/customer/rooms"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Ver habitaciones disponibles
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Si no hay guest logueado
  if (!guest) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-16">
            <Person className="text-blue-300 mx-auto mb-4" style={{ fontSize: '4rem' }} />
            <h3 className="text-2xl font-bold text-white mb-4">
              Debes iniciar sesión
            </h3>
            <p className="text-blue-200 mb-8">
              Para ver tus reservas, debes iniciar sesión en tu cuenta
            </p>
            <Link 
              href="/login"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Iniciar sesión
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-blue-200 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span className="mx-2">›</span>
          <span className="text-white">Mis Reservas</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mis Reservas
          </h1>
          <p className="text-blue-200 text-lg md:text-xl max-w-2xl mx-auto">
            Gestiona y revisa todas tus reservas de hotel
          </p>
        </div>

        {/* Filtros */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedFilter === filter.id
                    ? 'bg-white text-blue-600 shadow-lg'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/30'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lista de reservas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredReservations.map((reservation) => (
            <div
              key={reservation.booking_id}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 border border-white/20"
            >
              {/* Header de la reserva */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    #{reservation.booking_id}
                  </h3>
                  <p className="text-blue-200 text-sm">
                    Creada el {formatDate(reservation.created_at)}
                  </p>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                  {getStatusIcon(reservation.status)}
                  {normalizeStatus(reservation.status)}
                </div>
              </div>

              {/* Información de la habitación */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Hotel className="text-blue-300" fontSize="small" />
                  <RoomDetails roomId={reservation.room_id} />
                </div>
              </div>

              {/* Fechas */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <CalendarToday className="text-blue-300" fontSize="small" />
                  <span className="text-white font-semibold">Fechas de estadía</span>
                </div>
                <div className="ml-6 text-blue-200">
                  <p>{formatDate(reservation.check_in)} - {formatDate(reservation.check_out)}</p>
                  <p className="text-sm">{reservation.nights} noche{(reservation.nights || 0) > 1 ? 's' : ''}</p>
                </div>
              </div>

              {/* Huéspedes */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Person className="text-blue-300" fontSize="small" />
                  <span className="text-white font-semibold">Huéspedes</span>
                </div>
                <p className="text-blue-200 ml-6">
                  {reservation.adults} adulto{reservation.adults > 1 ? 's' : ''}
                  {reservation.children > 0 && `, ${reservation.children} niño${reservation.children > 1 ? 's' : ''}`}
                </p>
              </div>

              {/* Solicitudes especiales */}
              {reservation.special_requests && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-white font-semibold">Solicitudes especiales</span>
                  </div>
                  <p className="text-blue-200 ml-6 text-sm italic">
                    {reservation.special_requests}
                  </p>
                </div>
              )}

              {/* Total - Por ahora comentado hasta que tengamos datos de payment */}
              {/* 
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <AttachMoney className="text-blue-300" fontSize="small" />
                  <span className="text-white font-semibold">Total pagado</span>
                </div>
                <p className="text-white text-xl font-bold ml-6">
                  ${(reservation.total || 0).toLocaleString(undefined, {minimumFractionDigits:2})}
                </p>
              </div>
              */}

              {/* Botón de acción */}
              <div className="flex gap-3 mt-6">
                <Link 
                  href={`/customer/reserva/${reservation.booking_id}`}
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <Visibility fontSize="small" />
                  Ver detalles
                </Link>
                {normalizeStatus(reservation.status) === 'Confirmada' && (
                  <button 
                    onClick={() => handleCancelBooking(reservation.booking_id)}
                    disabled={cancellingBookingId === reservation.booking_id || isCancelling}
                    className="flex-1 text-center bg-red-600/20 hover:bg-red-600/30 disabled:opacity-50 disabled:cursor-not-allowed text-red-300 font-medium py-3 px-4 rounded-lg transition-colors duration-300 border border-red-400/30 flex items-center justify-center gap-2"
                  >
                    {cancellingBookingId === reservation.booking_id ? (
                      <>
                        <CircularProgress size={16} sx={{ color: 'inherit' }} />
                        Cancelando...
                      </>
                    ) : (
                      <>
                        <CancelIcon fontSize="small" />
                        Cancelar
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* No results */}
        {filteredReservations.length === 0 && (
          <div className="text-center py-16">
            <Hotel className="text-blue-300 mx-auto mb-4" style={{ fontSize: '4rem' }} />
            <h3 className="text-2xl font-bold text-white mb-4">
              No hay reservas {selectedFilter !== 'all' ? filters.find(f => f.id === selectedFilter)?.label.toLowerCase() : ''}
            </h3>
            <p className="text-blue-200 mb-8">
              {selectedFilter === 'all' 
                ? 'Aún no has realizado ninguna reserva. ¡Explora nuestras habitaciones!'
                : 'Prueba con otro filtro o explora nuestras habitaciones disponibles.'
              }
            </p>
            <Link 
              href="/customer/rooms"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Ver habitaciones disponibles
            </Link>
          </div>
        )}

        {/* Botón para crear nueva reserva */}
        {filteredReservations.length > 0 && (
          <div className="text-center mt-12">
            <Link 
              href="/customer/rooms"
              className="inline-block bg-white hover:bg-gray-100 text-blue-600 font-bold py-4 px-8 rounded-lg transition-colors duration-300 shadow-lg"
            >
              Hacer nueva reserva
            </Link>
          </div>
        )}

        {/* Diálogo de confirmación para cancelar reserva */}
        <Dialog 
          open={showCancelDialog} 
          onClose={handleCloseCancelDialog}
          PaperProps={{
            sx: {
              borderRadius: '16px',
              bgcolor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }
          }}
        >
          <DialogTitle sx={{ 
            color: '#1e3a8a', 
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: 2
          }}>
            <CancelIcon color="error" />
            Cancelar Reserva
          </DialogTitle>
          <DialogContent>
            <p style={{ color: '#374151', marginBottom: '16px' }}>
              ¿Estás seguro de que quieres cancelar esta reserva?
            </p>
            <div style={{ 
              padding: '12px', 
              backgroundColor: '#fef3cd', 
              border: '1px solid #fbbf24',
              borderRadius: '8px',
              color: '#92400e'
            }}>
              <strong>Importante:</strong> Esta acción no se puede deshacer y se aplicarán las políticas de cancelación correspondientes.
            </div>
          </DialogContent>
          <DialogActions sx={{ padding: '16px 24px' }}>
            <Button 
              onClick={handleCloseCancelDialog}
              sx={{ 
                color: '#6b7280',
                '&:hover': { backgroundColor: '#f3f4f6' }
              }}
            >
              No, mantener reserva
            </Button>
            <Button 
              onClick={confirmCancelBooking}
              variant="contained"
              color="error"
              sx={{ 
                borderRadius: '8px',
                textTransform: 'none',
                fontWeight: 'bold'
              }}
            >
              Sí, cancelar reserva
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar para notificaciones */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert 
            onClose={handleCloseSnackbar} 
            severity={snackbar.severity}
            sx={{ 
              width: '100%',
              borderRadius: '12px',
              '& .MuiAlert-icon': {
                fontSize: '1.5rem'
              }
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </div>
    </div>
  );
}
