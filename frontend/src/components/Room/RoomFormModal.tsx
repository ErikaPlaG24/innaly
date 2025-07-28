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
  Alert
} from '@mui/material';
import { 
  useCreateRoomMutation, 
  useUpdateRoomMutation,
  useGetAllRoomTypesQuery
} from '@/store/store';

interface RoomFormModalProps {
  open: boolean;
  onClose: () => void;
  room?: any;
  mode: 'create' | 'edit';
}

const RoomFormModal: React.FC<RoomFormModalProps> = ({
  open,
  onClose,
  room,
  mode
}) => {
  const [createRoom, { isLoading: isCreating }] = useCreateRoomMutation();
  const [updateRoom, { isLoading: isUpdating }] = useUpdateRoomMutation();
  const { data: roomTypesData } = useGetAllRoomTypesQuery();

  const [formData, setFormData] = useState({
    room_number: '',
    floor: 1,
    room_type_id: '',
    status: 'available'
  });

  const [error, setError] = useState('');

  // Initialize form when mode or room changes
  useEffect(() => {
    if (mode === 'edit' && room) {
      setFormData({
        room_number: room.room_number || '',
        floor: room.floor || 1,
        room_type_id: room.room_type_id || '',
        status: room.status || 'available'
      });
    } else {
      // Reset form for creation
      setFormData({
        room_number: '',
        floor: 1,
        room_type_id: '',
        status: 'available'
      });
    }
    setError('');
  }, [mode, room, open]);

  const handleSubmit = async () => {
    try {
      setError('');
      
      if (!formData.room_number || !formData.room_type_id) {
        setError('Por favor complete todos los campos obligatorios');
        return;
      }

      if (mode === 'create') {
        const submitData = {
          room_type_id: parseInt(formData.room_type_id),
          room_number: formData.room_number.trim(),
          floor: parseInt(formData.floor.toString()),
          status: formData.status
        };
        await createRoom(submitData).unwrap();
        console.log('Habitación creada exitosamente');
      } else {
        const submitData = {
          room_type_id: parseInt(formData.room_type_id),
          room_number: formData.room_number.trim(),
          floor: parseInt(formData.floor.toString()),
          status: formData.status
        };
        await updateRoom({ id: room.room_id, room: submitData }).unwrap();
        console.log('Habitación actualizada exitosamente');
      }
      
      onClose();
    } catch (error: any) {
      console.error('Error al guardar habitación:', error);
      if (error?.data?.detail?.includes('already exists')) {
        setError('Ya existe una habitación con este número');
      } else {
        setError('Error al guardar la habitación. Por favor intente nuevamente.');
      }
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const roomTypesArray = roomTypesData?.room_types || [];

  const statusOptions = [
    { value: 'available', label: 'Disponible' },
    { value: 'occupied', label: 'Ocupada' },
    { value: 'maintenance', label: 'Mantenimiento' },
    { value: 'cleaning', label: 'Limpieza' }
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle 
        sx={{ 
          backgroundColor: '#2196f3', 
          color: 'white',
          fontWeight: 'bold'
        }}
      >
        {mode === 'create' ? 'Crear Nueva Habitación' : 'Editar Habitación'}
      </DialogTitle>
      <DialogContent sx={{ pt: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Número de Habitación */}
          <TextField
            label="Número de Habitación *"
            value={formData.room_number}
            onChange={(e) => handleChange('room_number', e.target.value)}
            fullWidth
            placeholder="Ej: 101, 205A"
          />

          {/* Piso */}
          <TextField
            label="Piso *"
            type="number"
            value={formData.floor}
            onChange={(e) => handleChange('floor', parseInt(e.target.value) || 1)}
            fullWidth
            inputProps={{ min: 1, max: 50 }}
          />

          {/* Tipo de Habitación */}
          <TextField
            select
            label="Tipo de Habitación *"
            value={formData.room_type_id}
            onChange={(e) => handleChange('room_type_id', e.target.value)}
            fullWidth
          >
            {roomTypesArray.map((roomType: any) => (
              <MenuItem key={roomType.room_type_id} value={roomType.room_type_id}>
                {roomType.name} - {roomType.capacity} personas
              </MenuItem>
            ))}
          </TextField>

          {/* Estado */}
          <TextField
            select
            label="Estado *"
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

        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
          * Campos obligatorios
        </Typography>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose}>
          Cancelar
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained"
          disabled={isCreating || isUpdating}
        >
          {mode === 'create' ? 'Crear Habitación' : 'Guardar Cambios'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RoomFormModal;
