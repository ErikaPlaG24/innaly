'use client';

import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Chip,
  Box,
  Divider,
  Stack
} from '@mui/material';

interface BookingViewModalProps {
  open: boolean;
  onClose: () => void;
  booking: any;
  guest: any;
}

const BookingViewModal: React.FC<BookingViewModalProps> = ({
  open,
  onClose,
  booking,
  guest
}) => {
  if (!booking) return null;

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed': return { backgroundColor: '#4caf50', color: 'white' };
      case 'pending': return { backgroundColor: '#ff9800', color: 'white' };
      case 'cancelled': return { backgroundColor: '#f44336', color: 'white' };
      case 'completed': return { backgroundColor: '#2196f3', color: 'white' };
      case 'no_show': return { backgroundColor: '#9e9e9e', color: 'white' };
      default: return { backgroundColor: '#e0e0e0', color: 'black' };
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
    if (!dateString) return 'No especificada';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ backgroundColor: '#2196f3', color: 'white' }}>
        <Typography variant="h6" component="div">
          Detalles de la Reserva
        </Typography>
      </DialogTitle>
      
      <DialogContent sx={{ mt: 2 }}>
        <Stack spacing={3}>
          {/* Información del huésped */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
              Información del Huésped
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Nombre:
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {guest ? `${guest.first_name} ${guest.last_name}` : 'Huésped no encontrado'}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Email:
                </Typography>
                <Typography variant="body1">
                  {guest?.email || 'No especificado'}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Teléfono:
                </Typography>
                <Typography variant="body1">
                  {guest?.phone || 'No especificado'}
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Divider />

          {/* Información de la reserva */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
              Detalles de la Reserva
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  ID de Reserva:
                </Typography>
                <Typography variant="body1" sx={{ fontFamily: 'monospace' }}>
                  {booking.booking_id}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Estado:
                </Typography>
                <Chip
                  label={getStatusLabel(booking.status)}
                  sx={getStatusColor(booking.status)}
                  size="small"
                />
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Fuente:
                </Typography>
                <Typography variant="body1">
                  {booking.source === 'website' ? 'Sitio Web' : 
                   booking.source === 'reception' ? 'Recepción' : 
                   booking.source === 'mobile' ? 'Móvil' : booking.source}
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Divider />

          {/* Fechas y duración */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
              Fechas de Estancia
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Check-in:
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {formatDate(booking.check_in)}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Check-out:
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {formatDate(booking.check_out)}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Huéspedes:
                </Typography>
                <Typography variant="body1">
                  {booking.adults} adulto{booking.adults !== 1 ? 's' : ''}
                  {booking.children > 0 && `, ${booking.children} niño${booking.children !== 1 ? 's' : ''}`}
                </Typography>
              </Box>
            </Stack>
          </Box>

          {/* Solicitudes especiales */}
          {booking.special_requests && (
            <>
              <Divider />
              <Box>
                <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
                  Solicitudes Especiales
                </Typography>
                <Typography variant="body1" sx={{ 
                  backgroundColor: '#f8f9fa', 
                  p: 2, 
                  borderRadius: 1,
                  border: '1px solid #e9ecef'
                }}>
                  {booking.special_requests}
                </Typography>
              </Box>
            </>
          )}

          {/* Información adicional */}
          <Divider />
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
              Información Adicional
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Habitación:
                </Typography>
                <Typography variant="body1">
                  {booking.room_id || 'No asignada'}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Fecha de Creación:
                </Typography>
                <Typography variant="body1">
                  {booking.created_at ? new Date(booking.created_at).toLocaleDateString('es-ES') : 'No especificada'}
                </Typography>
              </Box>
              
              {booking.updated_at && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Última Actualización:
                  </Typography>
                  <Typography variant="body1">
                    {new Date(booking.updated_at).toLocaleDateString('es-ES')}
                  </Typography>
                </Box>
              )}
            </Stack>
          </Box>
        </Stack>
      </DialogContent>
      
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} variant="outlined">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BookingViewModal;
