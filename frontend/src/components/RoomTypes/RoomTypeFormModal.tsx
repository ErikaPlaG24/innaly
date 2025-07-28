'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Alert
} from '@mui/material';
import {
  useCreateRoomTypeMutation,
  useUpdateRoomTypeMutation
} from '@/store/store';

interface RoomTypeFormModalProps {
  open: boolean;
  onClose: () => void;
  mode: 'create' | 'edit';
  roomType?: any;
}

const RoomTypeFormModal: React.FC<RoomTypeFormModalProps> = ({
  open,
  onClose,
  mode,
  roomType
}) => {
  const [createRoomType] = useCreateRoomTypeMutation();
  const [updateRoomType] = useUpdateRoomTypeMutation();

  // Estados del formulario
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    capacity: '',
    base_price: '',
    amenities: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');

  // Inicializar formulario cuando cambia el roomType o el modo
  useEffect(() => {
    if (mode === 'edit' && roomType) {
      setFormData({
        name: roomType.name || '',
        description: roomType.description || '',
        capacity: roomType.capacity?.toString() || '',
        base_price: roomType.base_price?.toString() || '',
        amenities: roomType.amenities || ''
      });
    } else {
      setFormData({
        name: '',
        description: '',
        capacity: '',
        base_price: '',
        amenities: ''
      });
    }
    setErrors({});
    setSubmitError('');
  }, [mode, roomType, open]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Validación de nombre
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio';
    } else if (formData.name.length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    }

    // Validación de capacidad
    if (!formData.capacity) {
      newErrors.capacity = 'La capacidad máxima es obligatoria';
    } else {
      const capacity = parseInt(formData.capacity);
      if (isNaN(capacity) || capacity < 1 || capacity > 10) {
        newErrors.capacity = 'La capacidad debe estar entre 1 y 10 personas';
      }
    }

    // Validación de precio
    if (!formData.base_price) {
      newErrors.base_price = 'El precio base es obligatorio';
    } else {
      const price = parseFloat(formData.base_price);
      if (isNaN(price) || price < 0) {
        newErrors.base_price = 'El precio debe ser un número positivo';
      } else if (price > 99999) {
        newErrors.base_price = 'El precio no puede exceder $99,999';
      }
    }

    // Validación de descripción (opcional pero con límite)
    if (formData.description && formData.description.length > 500) {
      newErrors.description = 'La descripción no puede exceder 500 caracteres';
    }

    // Validación de amenidades (opcional pero con límite)
    if (formData.amenities && formData.amenities.length > 1000) {
      newErrors.amenities = 'Las amenidades no pueden exceder 1000 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const submitData = {
        name: formData.name.trim(),
        description: formData.description.trim() || undefined,
        capacity: parseInt(formData.capacity),
        base_price: parseFloat(formData.base_price),
        amenities: formData.amenities.trim() || undefined
      };

      if (mode === 'create') {
        await createRoomType(submitData).unwrap();
      } else {
        await updateRoomType({
          id: roomType.room_type_id,
          roomType: submitData
        }).unwrap();
      }

      onClose();
    } catch (error: any) {
      console.error('Error al guardar tipo de habitación:', error);
      setSubmitError(
        error?.data?.message || 
        'Error al guardar el tipo de habitación. Por favor, inténtelo de nuevo.'
      );
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      description: '',
      capacity: '',
      base_price: '',
      amenities: ''
    });
    setErrors({});
    setSubmitError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle 
        sx={{ 
          backgroundColor: '#2196f3', 
          color: 'white',
          fontWeight: 'bold'
        }}
      >
        {mode === 'create' ? 'Crear Nuevo Tipo de Habitación' : 'Editar Tipo de Habitación'}
      </DialogTitle>
      
      <DialogContent sx={{ pt: 3 }}>
        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Nombre */}
          <TextField
            label="Nombre del Tipo *"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
            placeholder="Ej: Habitación Estándar, Suite Ejecutiva"
          />

          {/* Descripción */}
          <TextField
            label="Descripción"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            error={!!errors.description}
            helperText={errors.description || `${formData.description.length}/500 caracteres`}
            fullWidth
            multiline
            rows={3}
            placeholder="Describe las características principales de este tipo de habitación..."
          />

          <Box sx={{ display: 'flex', gap: 2 }}>
            {/* Capacidad Máxima */}
            <TextField
              label="Capacidad Máxima *"
              type="number"
              value={formData.capacity}
              onChange={(e) => handleInputChange('capacity', e.target.value)}
              error={!!errors.capacity}
              helperText={errors.capacity}
              fullWidth
              inputProps={{ min: 1, max: 10 }}
              placeholder="Número de personas"
            />

            {/* Precio Base */}
            <TextField
              label="Precio Base (MXN) *"
              type="number"
              value={formData.base_price}
              onChange={(e) => handleInputChange('base_price', e.target.value)}
              error={!!errors.base_price}
              helperText={errors.base_price}
              fullWidth
              inputProps={{ min: 0, step: 0.01 }}
              placeholder="0.00"
            />
          </Box>

          {/* Amenidades */}
          <TextField
            label="Amenidades"
            value={formData.amenities}
            onChange={(e) => handleInputChange('amenities', e.target.value)}
            error={!!errors.amenities}
            helperText={errors.amenities || `${formData.amenities.length}/1000 caracteres`}
            fullWidth
            multiline
            rows={4}
            placeholder="WiFi gratuito, TV por cable, aire acondicionado, minibar, caja fuerte..."
          />
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
          * Campos obligatorios
        </Typography>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={handleClose}>
          Cancelar
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained"
          disabled={Object.keys(errors).length > 0}
        >
          {mode === 'create' ? 'Crear Tipo' : 'Guardar Cambios'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RoomTypeFormModal;
