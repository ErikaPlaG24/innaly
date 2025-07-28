'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Box,
  CircularProgress,
  Alert
} from '@mui/material';
import { 
  useCreateUserMutation,
  useUpdateUserMutation 
} from '@/store/store';

interface User {
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  phone?: string;
  role_id: number;
  is_active: boolean;
  created_at: string;
}

interface UserFormModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  mode: 'create' | 'edit';
}

const UserFormModal: React.FC<UserFormModalProps> = ({
  open,
  onClose,
  user,
  mode
}) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    username: '',
    phone: '',
    password: '' as string | undefined,
    role_id: 1,
    is_active: true
  });

  const [errors, setErrors] = useState<any>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [createUser] = useCreateUserMutation();
  const [updateUser] = useUpdateUserMutation();

  useEffect(() => {
    if (mode === 'edit' && user) {
      setFormData({
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        username: user.username,
        phone: user.phone || '',
        password: undefined, // No mostrar la contraseña existente
        role_id: user.role_id,
        is_active: user.is_active
      });
    } else {
      setFormData({
        first_name: '',
        last_name: '',
        email: '',
        username: '',
        phone: '',
        password: '',
        role_id: 1,
        is_active: true
      });
    }
    setErrors({});
  }, [mode, user, open]);

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.first_name.trim()) {
      newErrors.first_name = 'El nombre es requerido';
    }

    if (!formData.last_name.trim()) {
      newErrors.last_name = 'El apellido es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.username.trim()) {
      newErrors.username = 'El nombre de usuario es requerido';
    }

    if (mode === 'create' && (!formData.password || !formData.password.trim())) {
      newErrors.password = 'La contraseña es requerida';
    }

    if (mode === 'create' && formData.password && formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      if (mode === 'create') {
        await createUser(formData).unwrap();
        console.log('Usuario creado correctamente');
      } else {
        const updateData = { ...formData };
        if (!updateData.password) {
          const { password, ...dataWithoutPassword } = updateData;
          await updateUser({ id: user!.user_id, user: dataWithoutPassword }).unwrap();
        } else {
          await updateUser({ id: user!.user_id, user: updateData }).unwrap();
        }
        console.log('Usuario actualizado correctamente');
      }
      onClose();
    } catch (error: any) {
      console.error('Error al guardar usuario:', error);
      if (error.data?.detail) {
        setErrors({ submit: error.data.detail });
      } else {
        setErrors({ submit: 'Error al guardar el usuario' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev: any) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Typography variant="h6">
          {mode === 'create' ? 'Crear Usuario' : 'Editar Usuario'}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mt: 2 }}>
          {errors.submit && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errors.submit}
            </Alert>
          )}

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Nombre"
                value={formData.first_name}
                onChange={(e) => handleChange('first_name', e.target.value)}
                error={!!errors.first_name}
                helperText={errors.first_name}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Apellido"
                value={formData.last_name}
                onChange={(e) => handleChange('last_name', e.target.value)}
                error={!!errors.last_name}
                helperText={errors.last_name}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Nombre de Usuario"
                value={formData.username}
                onChange={(e) => handleChange('username', e.target.value)}
                error={!!errors.username}
                helperText={errors.username}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Teléfono"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Rol</InputLabel>
                <Select
                  value={formData.role_id}
                  label="Rol"
                  onChange={(e) => handleChange('role_id', e.target.value)}
                >
                  <MenuItem value={0}>Administrador</MenuItem>
                  <MenuItem value={1}>Recepcionista</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth
                label={mode === 'create' ? 'Contraseña' : 'Nueva Contraseña (opcional)'}
                type="password"
                value={formData.password || ''}
                onChange={(e) => handleChange('password', e.target.value)}
                error={!!errors.password}
                helperText={errors.password || (mode === 'edit' ? 'Dejar vacío para mantener la contraseña actual' : '')}
                required={mode === 'create'}
              />
            </Grid>

            {mode === 'edit' && (
              <Grid size={12}>
                <FormControl fullWidth>
                  <InputLabel>Estado</InputLabel>
                  <Select
                    value={formData.is_active ? 'true' : 'false'}
                    label="Estado"
                    onChange={(e) => handleChange('is_active', e.target.value === 'true')}
                  >
                    <MenuItem value="true">Activo</MenuItem>
                    <MenuItem value="false">Inactivo</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            )}
          </Grid>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting}
          sx={{
            backgroundColor: '#2196f3',
            '&:hover': { backgroundColor: '#1976d2' }
          }}
        >
          {isSubmitting ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            mode === 'create' ? 'Crear' : 'Actualizar'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserFormModal;
