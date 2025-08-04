'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  Alert,
  CircularProgress,
  IconButton,
  Grid
} from '@mui/material';
import {
  Close as CloseIcon,
  Person as PersonIcon,
  Save as SaveIcon
} from '@mui/icons-material';
import { useCreateGuestMutation, useUpdateGuestMutation } from '@/store/api/adminApi';

interface Guest {
  guest_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birthdate?: string;
  address?: string;
  password?: string;
}

interface GuestModalProps {
  open: boolean;
  guest: Guest | null;
  onClose: () => void;
  onSave: () => void;
}

interface FormData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birthdate: string;
  address: string;
  password?: string;
}

interface FormErrors {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  password?: string;
}

function GuestModal({ open, guest, onClose, onSave }: GuestModalProps) {
  const [formData, setFormData] = useState<FormData>({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    birthdate: '',
    address: '',
    password: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState<string>('');

  const [createGuest, { isLoading: isCreating }] = useCreateGuestMutation();
  const [updateGuest, { isLoading: isUpdating }] = useUpdateGuestMutation();

  const isLoading = isCreating || isUpdating;
  const isEditing = Boolean(guest);

  useEffect(() => {
    if (guest) {
      setFormData({
        first_name: guest.first_name || '',
        last_name: guest.last_name || '',
        email: guest.email || '',
        phone: guest.phone || '',
        birthdate: guest.birthdate ? guest.birthdate.split('T')[0] : '',
        address: guest.address || '',
        password: ''
      });
    } else {
      setFormData({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        birthdate: '',
        address: '',
        password: ''
      });
    }
    setErrors({});
    setApiError('');
  }, [guest, open]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.first_name.trim()) {
      newErrors.first_name = 'El nombre es requerido';
    }

    if (!formData.last_name.trim()) {
      newErrors.last_name = 'El apellido es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
    } else if (!/^[0-9+\-\s()]+$/.test(formData.phone)) {
      newErrors.phone = 'El teléfono no es válido';
    }

    // Corrección aquí:
    if (!isEditing) {
      if (!(formData.password && formData.password.trim())) {
        newErrors.password = 'La contraseña es requerida';
      } else if (formData.password.length < 6) {
        newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
      }
    } else {
      if (formData.password && formData.password.length > 0 && formData.password.length < 6) {
        newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({ ...formData, [field]: event.target.value });
    // Clear field error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors({ ...errors, [field]: undefined });
    }
    setApiError('');
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      if (isEditing && guest) {
        const updateData = { ...formData };
        // Don't send password if it's empty (keep existing password)
        if (!formData.password || !formData.password.trim()) {
          delete updateData.password;
        }
        
        await updateGuest({
          guestId: guest.guest_id,
          guestData: updateData
        }).unwrap();
      } else {
        await createGuest(formData).unwrap();
      }
      
      onSave();
    } catch (error: any) {
      console.error('Error saving guest:', error);
      if (error.data?.body?.email) {
        setApiError('Este email ya está registrado');
      } else if (error.data?.message) {
        setApiError(error.data.message);
      } else {
        setApiError('Error al guardar el huésped. Por favor, intenta de nuevo.');
      }
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      onClose();
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose}
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle sx={{ m: 0, p: 3, pb: 1 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={1}>
            <PersonIcon color="primary" />
            <Typography variant="h6" component="div">
              {isEditing ? 'Editar Huésped' : 'Nuevo Huésped'}
            </Typography>
          </Box>
          <IconButton
            onClick={handleClose}
            disabled={isLoading}
            size="small"
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        {apiError && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {apiError}
          </Alert>
        )}

        <Box display="flex" flexWrap="wrap" gap={3}>
          <Box flex="1 1 300px">
            <TextField
              fullWidth
              label="Nombre *"
              value={formData.first_name}
              onChange={handleInputChange('first_name')}
              error={!!errors.first_name}
              helperText={errors.first_name}
              disabled={isLoading}
            />
          </Box>

          <Box flex="1 1 300px">
            <TextField
              fullWidth
              label="Apellido *"
              value={formData.last_name}
              onChange={handleInputChange('last_name')}
              error={!!errors.last_name}
              helperText={errors.last_name}
              disabled={isLoading}
            />
          </Box>

          <Box flex="1 1 300px">
            <TextField
              fullWidth
              label="Email *"
              type="email"
              value={formData.email}
              onChange={handleInputChange('email')}
              error={!!errors.email}
              helperText={errors.email}
              disabled={isLoading}
            />
          </Box>

          <Box flex="1 1 300px">
            <TextField
              fullWidth
              label="Teléfono *"
              value={formData.phone}
              onChange={handleInputChange('phone')}
              error={!!errors.phone}
              helperText={errors.phone}
              disabled={isLoading}
            />
          </Box>

          <Box flex="1 1 300px">
            <TextField
              fullWidth
              label="Fecha de Nacimiento"
              type="date"
              value={formData.birthdate}
              onChange={handleInputChange('birthdate')}
              InputLabelProps={{ shrink: true }}
              disabled={isLoading}
            />
          </Box>

          <Box flex="1 1 300px">
            <TextField
              fullWidth
              label={isEditing ? 'Nueva Contraseña' : 'Contraseña *'}
              type="password"
              value={formData.password}
              onChange={handleInputChange('password')}
              error={!!errors.password}
              helperText={
                errors.password || 
                (isEditing ? 'Dejar vacío para mantener la contraseña actual' : '')
              }
              disabled={isLoading}
            />
          </Box>

          <Box flex="1 1 100%">
            <TextField
              fullWidth
              label="Dirección"
              multiline
              rows={2}
              value={formData.address}
              onChange={handleInputChange('address')}
              disabled={isLoading}
            />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button
          onClick={handleClose}
          disabled={isLoading}
          color="inherit"
        >
          Cancelar
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          startIcon={
            isLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <SaveIcon />
            )
          }
          disabled={isLoading}
          sx={{
            backgroundColor: '#2196f3',
            '&:hover': {
              backgroundColor: '#1976d2'
            }
          }}
        >
          {isLoading ? 'Guardando...' : (isEditing ? 'Actualizar' : 'Crear')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default GuestModal;
