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
  Stack,
  Chip
} from '@mui/material';

interface RoomViewModalProps {
  open: boolean;
  onClose: () => void;
  room: any;
}

const RoomViewModal: React.FC<RoomViewModalProps> = ({
  open,
  onClose,
  room
}) => {
  if (!room) {
    return null;
  }

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'available':
        return 'success';
      case 'occupied':
        return 'error';
      case 'maintenance':
        return 'warning';
      case 'cleaning':
        return 'info';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'available':
        return 'Disponible';
      case 'occupied':
        return 'Ocupada';
      case 'maintenance':
        return 'Mantenimiento';
      case 'cleaning':
        return 'Limpieza';
      default:
        return status || 'Sin estado';
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ backgroundColor: '#2196f3', color: 'white' }}>
        <Typography variant="h6" component="div">
          Detalles de la Habitación {room.room_number}
        </Typography>
      </DialogTitle>
      
      <DialogContent sx={{ mt: 2 }}>
        <Stack spacing={3}>
          {/* Información básica */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
              Información Básica
            </Typography>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', gap: 4 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Número de Habitación
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {room.room_number}
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Piso
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {room.floor}
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ display: 'flex', gap: 4 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Estado
                  </Typography>
                  <Chip
                    label={getStatusLabel(room.status)}
                    color={getStatusColor(room.status) as any}
                    size="small"
                    sx={{ mt: 0.5 }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Precio por Noche
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {room.price_per_night 
                      ? new Intl.NumberFormat('es-MX', {
                          style: 'currency',
                          currency: 'MXN'
                        }).format(room.price_per_night)
                      : 'No especificado'
                    }
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Box>

          {/* Características de la habitación */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
              Características
            </Typography>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', gap: 4 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Capacidad Máxima
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {room.max_occupancy || 'No especificado'} personas
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Tipo de Habitación
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {room.room_type_id || 'No especificado'}
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Box>

          {/* Descripción */}
          {room.description && (
            <Box>
              <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
                Descripción
              </Typography>
              <Typography variant="body1" sx={{ 
                backgroundColor: '#f8f9fa', 
                p: 2, 
                borderRadius: 1,
                border: '1px solid #e9ecef'
              }}>
                {room.description}
              </Typography>
            </Box>
          )}

          {/* Información adicional */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
              Información Adicional
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  ID de Habitación:
                </Typography>
                <Typography variant="body2">
                  {room.room_id}
                </Typography>
              </Box>
              
              {room.created_at && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Fecha de Creación:
                  </Typography>
                  <Typography variant="body2">
                    {new Date(room.created_at).toLocaleDateString('es-ES')}
                  </Typography>
                </Box>
              )}
              
              {room.last_updated && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Última Actualización:
                  </Typography>
                  <Typography variant="body2">
                    {new Date(room.last_updated).toLocaleDateString('es-ES')}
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

export default RoomViewModal;
