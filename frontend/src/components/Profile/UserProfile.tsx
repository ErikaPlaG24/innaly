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
import { updateUserProfilePhoto } from '@/store/slices/authSlice';
import {
  useUpdateUserMutation,
  useGetUserProfilePhotoQuery,
  useUpdateUserProfilePhotoMutation,
  useDeleteUserProfilePhotoMutation
} from '@/store/store';

export default function UserProfile() {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deletePhotoDialog, setDeletePhotoDialog] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    username: user?.username || '',
    phone: user?.phone || '',
  });

  // API calls
  const [updateUser, { isLoading: isUpdatingUser }] = useUpdateUserMutation();
  const [updateProfilePhoto, { isLoading: isUploadingPhoto }] = useUpdateUserProfilePhotoMutation();
  const [deleteProfilePhoto, { isLoading: isDeletingPhoto }] = useDeleteUserProfilePhotoMutation();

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

  // Manejar subida de foto
  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !user?.user_id) return;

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
      const result = await updateProfilePhoto({ userId: user.user_id, file }).unwrap();
      // Actualizar el estado del usuario con la nueva foto
      if (result?.file_id) {
        dispatch(updateUserProfilePhoto(result.file_id));
      }
      setSuccess('Foto de perfil actualizada exitosamente');
    } catch (error: any) {
      console.error('Error al subir foto:', error);
      setError('Error al subir la foto de perfil');
    }
  };

  // Eliminar foto de perfil
  const handleDeletePhoto = async () => {
    if (!user?.user_id) return;

    try {
      setError('');
      await deleteProfilePhoto(user.user_id).unwrap();
      // Actualizar el estado del usuario para eliminar la foto
      dispatch(updateUserProfilePhoto(''));
      setDeletePhotoDialog(false);
      setSuccess('Foto de perfil eliminada exitosamente');
    } catch (error: any) {
      console.error('Error al eliminar foto:', error);
      setError('Error al eliminar la foto de perfil');
    }
  };

  // URL de la foto de perfil
  const profilePhotoUrl = user?.profile_photo 
    ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'}/api/filestorage/${user.profile_photo}`
    : undefined;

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
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography>No se pudo cargar la información del usuario</Typography>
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

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        {/* Foto de perfil */}
        <Box sx={{ flex: { xs: '1', md: '0 0 350px' } }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>
                Foto de Perfil
              </Typography>
              
              <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
                <Avatar
                  src={profilePhotoUrl}
                  sx={{
                    width: 150,
                    height: 150,
                    fontSize: '3rem',
                    bgcolor: '#2196f3'
                  }}
                >
                  {!profilePhotoUrl && `${user.first_name[0]}${user.last_name[0]}`}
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
