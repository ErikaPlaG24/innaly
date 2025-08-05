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
  useUpdateUserMutation
} from '@/store/store';

export default function UserProfile() {
  const { user } = useSelector((state: RootState) => state.auth);
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    username: user?.username || '',
    phone: user?.phone || '',
  });

  // API calls
  const [updateUser, { isLoading: isUpdatingUser }] = useUpdateUserMutation();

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

      if (!formData.first_name.trim() || !formData.last_name.trim() || !formData.email.trim()) {
        setError('Los campos nombre, apellido y email son obligatorios');
        return;
      }

      if (!/\S+@\S+\.\S+/.test(formData.email)) {
        setError('Por favor ingresa un email válido');
        return;
      }

      await updateUser({
        id: user!.user_id,
        user: {
          first_name: formData.first_name.trim(),
          last_name: formData.last_name.trim(),
          email: formData.email.trim(),
          username: formData.username.trim(),
          phone: formData.phone.trim() || undefined,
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
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      email: user?.email || '',
      username: user?.username || '',
      phone: user?.phone || '',
    });
    setEditMode(false);
    setError('');
  };

  const getRoleText = (roleId: number) => {
    const roles = {
      0: 'Administrador',
      1: 'Recepcionista',
      2: 'Gerente',
      3: 'Mantenimiento',
      4: 'Limpieza'
    };
    return roles[roleId as keyof typeof roles] || 'Usuario';
  };

  if (!user) {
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
            Cargando información del usuario...
          </Typography>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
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

        <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
          {/* Avatar con iniciales */}
          <Box sx={{ flex: { xs: '1', md: '0 0 350px' } }}>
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
                  {`${user.first_name[0]}${user.last_name[0]}`}
                </Avatar>

                <Typography variant="body2" color="text.secondary">
                  {user.first_name} {user.last_name}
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
                    label="Nombre de usuario"
                    value={formData.username}
                    onChange={(e) => handleChange('username', e.target.value)}
                    fullWidth
                    disabled={!editMode}
                    variant={editMode ? "outlined" : "filled"}
                  />
                </Box>
                
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%' } }}>
                  <TextField
                    label="Teléfono"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    fullWidth
                    disabled={!editMode}
                    variant={editMode ? "outlined" : "filled"}
                  />
                </Box>
                
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%' } }}>
                  <TextField
                    label="Rol"
                    value={getRoleText(user.role_id)}
                    fullWidth
                    disabled
                    variant="filled"
                  />
                </Box>
              </Box>

              {editMode && (
                <Box sx={{ display: 'flex', gap: 2, mt: 3, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    startIcon={<CancelIcon />}
                    onClick={handleCancel}
                    disabled={isUpdatingUser}
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={handleSave}
                    disabled={isUpdatingUser}
                    sx={{ backgroundColor: '#2196f3' }}
                  >
                    {isUpdatingUser ? 'Guardando...' : 'Guardar Cambios'}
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
