'use client';

import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Divider
} from '@mui/material';

interface RoomTypeViewModalProps {
  open: boolean;
  onClose: () => void;
  roomType: any;
}

const RoomTypeViewModal: React.FC<RoomTypeViewModalProps> = ({
  open,
  onClose,
  roomType
}) => {
  if (!roomType) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle 
        sx={{ 
          backgroundColor: '#2196f3', 
          color: 'white',
          fontWeight: 'bold'
        }}
      >
        Detalles del Tipo de Habitación
      </DialogTitle>
      <DialogContent sx={{ pt: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Box sx={{ flex: '1 1 300px', minWidth: '200px' }}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Nombre del Tipo
              </Typography>
              <Typography variant="h6" sx={{ mb: 2 }}>
                {roomType.name}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Descripción
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {roomType.description || 'Sin descripción disponible'}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ flex: '1 1 300px', minWidth: '200px' }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Capacidad Máxima
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {roomType.capacity} personas
            </Typography>
          </Box>
          <Box sx={{ flex: '1 1 300px', minWidth: '200px' }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Precio Base
            </Typography>
            <Typography variant="h6" color="primary" sx={{ mb: 2 }}>
              {formatPrice(parseFloat(roomType.base_price))}
            </Typography>
          </Box>
        </Box>

        {roomType.amenities && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Amenidades
              </Typography>
              <Typography variant="body1">
                {roomType.amenities}
              </Typography>
            </Box>
          </>
        )}

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              ID del Tipo
            </Typography>
            <Typography variant="body2">
              {roomType.room_type_id}
            </Typography>
          </Box>
          {roomType.created_at && (
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Fecha de Creación
              </Typography>
              <Typography variant="body2">
                {new Date(roomType.created_at).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Typography>
            </Box>
          )}
          {roomType.updated_at && (
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Última Actualización
              </Typography>
              <Typography variant="body2">
                {new Date(roomType.updated_at).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Typography>
            </Box>
          )}
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} variant="contained">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RoomTypeViewModal;
