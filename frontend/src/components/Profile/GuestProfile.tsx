'use client'
import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Avatar,
  Alert,
  Divider,
  Card,
  CardContent,
  CircularProgress,
  Skeleton
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import {
  useUpdateGuestMutation
} from '@/store/store';

export default function GuestProfile() {
  const { guest } = useSelector((state: RootState) => state.auth);
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    first_name: guest?.first_name || '',
    last_name: guest?.last_name || '',
    email: guest?.email || '',
    phone: guest?.phone || '',
    birthdate: guest?.birthdate ? guest.birthdate.split('T')[0] : '',
    address: guest?.address || '',
  });

  // API calls
  const [updateGuest, { isLoading: isUpdatingGuest }] = useUpdateGuestMutation();

  // Manejar cambios en el formulario
  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Guardar cambios del perfil
  const handleSave = async () => {
    try {
      setError('');
      setSuccess('');

      if (!formData.first_name.trim() || !formData.last_name.trim() || !formData.email.trim() || !formData.phone.trim()) {
        setError('Los campos nombre, apellido, email y teléfono son obligatorios');
        return;
      }

      if (!/\S+@\S+\.\S+/.test(formData.email)) {
        setError('Por favor ingresa un email válido');
        return;
      }

      if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
        setError('Por favor ingresa un número de teléfono válido');
        return;
      }

      // Validar fecha de nacimiento si está presente
      if (formData.birthdate) {
        const birthDate = new Date(formData.birthdate);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        
        if (age < 18 || age > 120) {
          setError('La fecha de nacimiento debe corresponder a una persona entre 18 y 120 años');
          return;
        }
      }

      await updateGuest({
        id: guest!.guest_id,
        guest: {
          first_name: formData.first_name.trim(),
          last_name: formData.last_name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          birthdate: formData.birthdate || undefined,
          address: formData.address.trim() || undefined,
        }
      }).unwrap();

      setSuccess('Perfil actualizado exitosamente');
      setEditMode(false);
    } catch (error: any) {
      console.error('Error al actualizar perfil:', error);
      setError(error?.data?.detail || 'Error al actualizar el perfil');
    }
  };

  // Cancelar edición
  const handleCancel = () => {
    setFormData({
      first_name: guest?.first_name || '',
      last_name: guest?.last_name || '',
      email: guest?.email || '',
      phone: guest?.phone || '',
      birthdate: guest?.birthdate ? guest.birthdate.split('T')[0] : '',
      address: guest?.address || '',
    });
    setEditMode(false);
    setError('');
  };

  if (!guest) {
    return (
      <Box 
        sx={{ 
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 3,
          minHeight: '50vh'
        }}
      >
        <Card sx={{ p: 4, textAlign: 'center', borderRadius: 3, boxShadow: 3 }}>
          <CircularProgress size={60} sx={{ color: '#1976d2', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            Cargando información del huésped...
          </Typography>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', px: 2 }}>

        {/* Alerts */}
        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setSuccess('')}>
            {success}
          </Alert>
        )}

        {/* Header con botón de editar */}
        <Paper sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h4" component="h1" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
              Mi Perfil
            </Typography>
            {!editMode && (
              <Button
                variant="contained"
                startIcon={<EditIcon />}
                onClick={() => setEditMode(true)}
                sx={{ backgroundColor: '#2196f3' }}
              >
                Editar Perfil
              </Button>
            )}
          </Box>
        </Paper>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
          {/* Avatar con iniciales */}
          <Box sx={{ flex: { xs: '1 1 100%', md: '0 0 300px' } }}>
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
              <CardContent sx={{ textAlign: 'center' }}>
                
                <Avatar
                  sx={{
                    width: 150,
                    height: 150,
                    fontSize: '3rem',
                    bgcolor: '#2196f3',
                    mx: 'auto',
                    mb: 2
                  }}
                >
                  {`${guest.first_name[0]}${guest.last_name[0]}`}
                </Avatar>

                <Typography variant="body2" color="text.secondary">
                  {guest.first_name} {guest.last_name}
                </Typography>
              </CardContent>
            </Card>
          </Box>

          {/* Información del perfil */}
          <Box sx={{ flex: 1 }}>
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Información Personal
              </Typography>
              <Divider sx={{ mb: 3 }} />

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%' } }}>
                  <TextField
                    label="Nombre *"
                    value={formData.first_name}
                    onChange={(e) => handleChange('first_name', e.target.value)}
                    fullWidth
                    disabled={!editMode}
                    variant={editMode ? "outlined" : "filled"}
                  />
                </Box>
                
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%' } }}>
                  <TextField
                    label="Apellido *"
                    value={formData.last_name}
                    onChange={(e) => handleChange('last_name', e.target.value)}
                    fullWidth
                    disabled={!editMode}
                    variant={editMode ? "outlined" : "filled"}
                  />
                </Box>
                
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%' } }}>
                  <TextField
                    label="Email *"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    fullWidth
                    disabled={!editMode}
                    variant={editMode ? "outlined" : "filled"}
                  />
                </Box>
                
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%' } }}>
                  <TextField
                    label="Teléfono *"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    fullWidth
                    disabled={!editMode}
                    variant={editMode ? "outlined" : "filled"}
                  />
                </Box>
                
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%' } }}>
                  <TextField
                    label="Fecha de Nacimiento"
                    type="date"
                    value={formData.birthdate}
                    onChange={(e) => handleChange('birthdate', e.target.value)}
                    fullWidth
                    disabled={!editMode}
                    variant={editMode ? "outlined" : "filled"}
                    InputLabelProps={{ shrink: true }}
                  />
                </Box>
                
                <Box sx={{ flex: '1 1 100%' }}>
                  <TextField
                    label="Dirección"
                    value={formData.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    fullWidth
                    disabled={!editMode}
                    variant={editMode ? "outlined" : "filled"}
                    multiline
                    rows={2}
                  />
                </Box>
              </Box>

              {editMode && (
                <Box sx={{ display: 'flex', gap: 2, mt: 3, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    startIcon={<CancelIcon />}
                    onClick={handleCancel}
                    disabled={isUpdatingGuest}
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={handleSave}
                    disabled={isUpdatingGuest}
                    sx={{ backgroundColor: '#2196f3' }}
                  >
                    {isUpdatingGuest ? 'Guardando...' : 'Guardar Cambios'}
                  </Button>
                </Box>
              )}
            </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    );
  }
