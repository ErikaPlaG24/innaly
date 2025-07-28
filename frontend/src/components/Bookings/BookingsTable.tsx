'use client';

import React, { useState } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import CancelIcon from '@mui/icons-material/Cancel';
import { 
  useCancelBookingMutation,
  useUpdateRoomMutation
} from '@/store/store';
import BookingViewModal from './BookingViewModal';
import BookingFormModal from './BookingFormModal';

interface BookingsTableProps {
  bookings: any[];
  guestsMap?: any;
}

const BookingsTable: React.FC<BookingsTableProps> = ({ bookings, guestsMap = {} }) => {
    const [cancelBooking] = useCancelBookingMutation();
    const [updateRoom] = useUpdateRoomMutation();
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState<string>('');
  
  // Estados para modales
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');

  const handleCancelClick = (bookingId: string) => {
    setSelectedBookingId(bookingId);
    setCancelDialogOpen(true);
  };

  const handleConfirmCancel = async () => {
    try {
      // Buscar la reserva que se va a cancelar para obtener el room_id
      const bookingToCancel = bookings.find((booking: any) => booking.booking_id === selectedBookingId);
      
      await cancelBooking(selectedBookingId).unwrap();
      console.log('Reserva cancelada correctamente');
      
      // Si encontramos la reserva y tenía estado confirmado, liberar la habitación
      if (bookingToCancel && (bookingToCancel.status === 'confirmed' || bookingToCancel.status === 'pending')) {
        try {
          await updateRoom({
            id: bookingToCancel.room_id,
            room: { status: 'available' }
          }).unwrap();
          console.log('Habitación liberada después de cancelar reserva');
        } catch (roomError) {
          console.error('Error al liberar habitación:', roomError);
        }
      }
      
      setCancelDialogOpen(false);
    } catch (error) {
      console.error('Error al cancelar reserva:', error);
    }
  };

  // Nuevos handlers para modales
  const handleViewClick = (booking: any) => {
    setSelectedBooking(booking);
    setViewModalOpen(true);
  };

  const handleEditClick = (booking: any) => {
    setSelectedBooking(booking);
    setFormMode('edit');
    setFormModalOpen(true);
  };

  const handleCreateClick = () => {
    setSelectedBooking(null);
    setFormMode('create');
    setFormModalOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'confirmada':
        return { backgroundColor: '#4caf50', color: 'white' };
      case 'pending':
      case 'pendiente':
        return { backgroundColor: '#ff9800', color: 'white' };
      case 'cancelled':
      case 'cancelada':
        return { backgroundColor: '#f44336', color: 'white' };
      case 'completed':
      case 'completada':
        return { backgroundColor: '#2196f3', color: 'white' };
      case 'no_show':
      case 'no se presentó':
        return { backgroundColor: '#9c27b0', color: 'white' };
      default:
        return { backgroundColor: '#9e9e9e', color: 'white' };
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed': return 'Confirmada';
      case 'pending': return 'Pendiente';
      case 'cancelled': return 'Cancelada';
      case 'completed': return 'Completada';
      case 'no_show': return 'No se presentó';
      default: return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#e3f2fd' }}>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                ID Reserva
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Huésped
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Check-in
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Check-out
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Habitación
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Estado
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }} align="center">
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking, index) => (
              <TableRow
                key={booking.booking_id}
                sx={{
                  backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                  '&:hover': {
                    backgroundColor: '#e3f2fd'
                  }
                }}
              >
                <TableCell sx={{ fontFamily: 'monospace', color: '#1976d2', fontWeight: 'bold' }}>
                  {booking.booking_id.substring(0, 8)}...
                </TableCell>
                <TableCell sx={{ color: '#333' }}>
                  {(() => {
                    const guest = guestsMap[booking.guest_id];
                    return guest ? `${guest.first_name} ${guest.last_name}` : 'N/A';
                  })()}
                </TableCell>
                <TableCell sx={{ color: '#666' }}>
                  {formatDate(booking.check_in)}
                </TableCell>
                <TableCell sx={{ color: '#666' }}>
                  {formatDate(booking.check_out)}
                </TableCell>
                <TableCell sx={{ color: '#666' }}>
                  {booking.room_id ? booking.room_id.substring(0, 8) + '...' : 'N/A'}
                </TableCell>
                <TableCell>
                  <Chip
                    label={getStatusLabel(booking.status)}
                    size="small"
                    sx={getStatusColor(booking.status)}
                  />
                </TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                    <IconButton
                      size="small"
                      sx={{
                        color: '#2196f3',
                        '&:hover': {
                          backgroundColor: '#e3f2fd'
                        }
                      }}
                      onClick={() => handleViewClick(booking)}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      sx={{
                        color: '#ff9800',
                        '&:hover': {
                          backgroundColor: '#fff3e0'
                        }
                      }}
                      onClick={() => handleEditClick(booking)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    {booking.status !== 'cancelled' && (
                      <IconButton
                        size="small"
                        sx={{
                          color: '#f44336',
                          '&:hover': {
                            backgroundColor: '#ffebee'
                          }
                        }}
                        onClick={() => handleCancelClick(booking.booking_id)}
                      >
                        <CancelIcon fontSize="small" />
                      </IconButton>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>



      {/* Dialog para confirmar cancelación */}
      <Dialog open={cancelDialogOpen} onClose={() => setCancelDialogOpen(false)}>
        <DialogTitle>Confirmar Cancelación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que deseas cancelar esta reserva?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCancelDialogOpen(false)}>No</Button>
          <Button onClick={handleConfirmCancel} color="warning" variant="contained">
            Cancelar Reserva
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal de visualización */}
      <BookingViewModal
        open={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        booking={selectedBooking}
        guest={selectedBooking ? guestsMap[selectedBooking.guest_id] : null}
      />

      {/* Modal de formulario (crear/editar) */}
      <BookingFormModal
        open={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        booking={selectedBooking}
        mode={formMode}
      />
    </Paper>
  );
};

export default BookingsTable;
