'use client'
import React, { useState, useRef } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Avatar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Divider,
  CircularProgress,
  Card,
  CardContent
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  PhotoCamera as PhotoCameraIcon,
  Delete as DeleteIcon
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { updateGuestProfilePhoto } from '@/store/slices/authSlice';
import {
  useUpdateGuestMutation,
  useUpdateGuestProfilePhotoMutation,
  useDeleteGuestProfilePhotoMutation
} from '@/store/store';

export default function GuestProfile() {
  const dispatch = useDispatch();
  const { guest } = useSelector((state: RootState) => state.auth);
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deletePhotoDialog, setDeletePhotoDialog] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
  const [updateProfilePhoto, { isLoading: isUploadingPhoto }] = useUpdateGuestProfilePhotoMutation();
  const [deleteProfilePhoto, { isLoading: isDeletingPhoto }] = useDeleteGuestProfilePhotoMutation();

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

  // Manejar subida de foto
  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !guest?.guest_id) return;

    // Limpiar el input para permitir seleccionar el mismo archivo de nuevo
    event.target.value = '';

    // Validaciones
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];

    if (file.size > maxSize) {
      setError('El archivo es demasiado grande. Máximo 5MB.');
      return;
    }

    if (!allowedTypes.includes(file.type)) {
      setError('Formato de archivo no soportado. Use JPG, PNG o GIF.');
      return;
    }

    try {
      setError('');
      setSuccess('');
      const result = await updateProfilePhoto({ guestId: guest.guest_id, file }).unwrap();
      // Actualizar el estado del guest con la nueva foto
      if (result?.file_id) {
        dispatch(updateGuestProfilePhoto(result.file_id));
      }
      setSuccess('Foto de perfil actualizada exitosamente');
    } catch (error: any) {
      // Mejor manejo de error: mostrar mensaje si existe, o el objeto error si no
      console.error('Error al subir foto:', error);
      let errorMsg = 'Error al subir la foto de perfil';
      if (error?.data?.detail) {
        errorMsg = error.data.detail;
      } else if (typeof error === 'string') {
        errorMsg = error;
      } else if (error && Object.keys(error).length > 0) {
        errorMsg = JSON.stringify(error);
      }
      setError(errorMsg);
    }
  };

  // Eliminar foto de perfil
  const handleDeletePhoto = async () => {
    if (!guest?.guest_id) return;

    try {
      setError('');
      await deleteProfilePhoto(guest.guest_id).unwrap();
      // Actualizar el estado del guest para eliminar la foto
      dispatch(updateGuestProfilePhoto(''));
      setDeletePhotoDialog(false);
      setSuccess('Foto de perfil eliminada exitosamente');
    } catch (error: any) {
      console.error('Error al eliminar foto:', error);
      setError('Error al eliminar la foto de perfil');
    }
  };

  // URL de la foto de perfil
  const profilePhotoUrl = guest?.profile_photo 
    ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'}/api/filestorage/${guest.profile_photo}`
    : null;

  if (!guest) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography>No se pudo cargar la información del huésped</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      {/* Header */}
      <Paper sx={{ p: 3, mb: 3 }}>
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
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        {/* Foto de perfil */}
        <Box sx={{ flex: { xs: '1 1 100%', md: '0 0 300px' } }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>
                Foto de Perfil
              </Typography>
              
              <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
                <Avatar
                  src={profilePhotoUrl || undefined}
                  sx={{
                    width: 150,
                    height: 150,
                    fontSize: '3rem',
                    bgcolor: '#2196f3'
                  }}
                >
                  {!profilePhotoUrl && `${guest.first_name[0]}${guest.last_name[0]}`}
                </Avatar>
                
                {(isUploadingPhoto || isDeletingPhoto) && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'rgba(0,0,0,0.5)',
                      borderRadius: '50%'
                    }}
                  >
                    <CircularProgress size={40} sx={{ color: 'white' }} />
                  </Box>
                )}
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handlePhotoUpload}
                  accept="image/*"
                  style={{ display: 'none' }}
                />
                <IconButton
                  color="primary"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingPhoto || isDeletingPhoto}
                >
                  <PhotoCameraIcon />
                </IconButton>
                
                {profilePhotoUrl && (
                  <IconButton
                    color="error"
                    onClick={() => setDeletePhotoDialog(true)}
                    disabled={isUploadingPhoto || isDeletingPhoto}
                  >
                    <DeleteIcon />
                  </IconButton>
                )}
              </Box>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                JPG, PNG o GIF (máx. 5MB)
              </Typography>
            </CardContent>
          </Card>
        </Box>

        {/* Información del perfil */}
        <Box sx={{ flex: 1 }}>
          <Card>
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

      {/* Dialog para confirmar eliminación de foto */}
      <Dialog open={deletePhotoDialog} onClose={() => setDeletePhotoDialog(false)}>
        <DialogTitle>Eliminar Foto de Perfil</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que quieres eliminar tu foto de perfil? Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeletePhotoDialog(false)}>
            Cancelar
          </Button>
          <Button 
            onClick={handleDeletePhoto} 
            color="error" 
            disabled={isDeletingPhoto}
          >
            {isDeletingPhoto ? 'Eliminando...' : 'Eliminar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
