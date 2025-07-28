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
  CircularProgress,
  Alert,
  IconButton,
  FormControlLabel,
  Switch
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { 
  useCreateUserMutation,
  useUpdateUserMutation 
} from '@/store/store';

interface Employee {
  user_id: string;
  role_id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  phone?: string;
  is_active: boolean;
  created_at: string;
}

interface StaffFormModalProps {
  open: boolean;
  onClose: () => void;
  employee: Employee | null;
  mode: 'create' | 'edit' | 'view';
}

const StaffFormModal: React.FC<StaffFormModalProps> = ({
  open,
  onClose,
  employee,
  mode
}) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    username: '',
    phone: '',
    role_id: 1,
    password: '',
    is_active: true
  });

  const [error, setError] = useState('');
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

  useEffect(() => {
    if (employee && (mode === 'edit' || mode === 'view')) {
      setFormData({
        first_name: employee.first_name,
        last_name: employee.last_name,
        email: employee.email,
        username: employee.username,
        phone: employee.phone || '',
        role_id: employee.role_id,
        password: '',
        is_active: employee.is_active
      });
    } else {
      setFormData({
        first_name: '',
        last_name: '',
        email: '',
        username: '',
        phone: '',
        role_id: 1,
        password: '',
        is_active: true
      });
    }
    setError('');
  }, [employee, mode, open]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {
    try {
      setError('');
      
      // Validaciones básicas
      if (!formData.first_name.trim() || !formData.last_name.trim() || 
          !formData.email.trim() || !formData.username.trim()) {
        setError('Todos los campos marcados con * son obligatorios');
        return;
      }

      if (mode === 'create' && !formData.password.trim()) {
        setError('La contraseña es obligatoria para crear un usuario');
        return;
      }

      if (mode === 'create') {
        await createUser(formData).unwrap();
      } else if (mode === 'edit' && employee) {
        await updateUser({ id: employee.user_id, user: formData }).unwrap();
      }

      onClose();
    } catch (error: any) {
      console.error('Error en operación:', error);
      setError(error?.data?.detail || 'Error en la operación');
    }
  };

  const getTitle = () => {
    switch (mode) {
      case 'create':
        return 'Agregar Nuevo Empleado';
      case 'edit':
        return 'Editar Empleado';
      case 'view':
        return 'Ver Detalles del Empleado';
      default:
        return 'Empleado';
    }
  };

  const isLoading = isCreating || isUpdating;
  const isReadOnly = mode === 'view';

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
        }
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #e0e0e0',
          pb: 2
        }}
      >
        <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
          {getTitle()}
        </Typography>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={3}>
          {employee && (mode === 'edit' || mode === 'view') && (
            <Grid size={12}>
              <TextField
                label="ID del Usuario"
                value={employee.user_id}
                fullWidth
                disabled
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#f5f5f5'
                  }
                }}
              />
            </Grid>
          )}

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Nombre *"
              value={formData.first_name}
              onChange={(e) => handleInputChange('first_name', e.target.value)}
              fullWidth
              required
              disabled={isReadOnly}
              variant="outlined"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Apellido *"
              value={formData.last_name}
              onChange={(e) => handleInputChange('last_name', e.target.value)}
              fullWidth
              required
              disabled={isReadOnly}
              variant="outlined"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Email *"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              fullWidth
              required
              disabled={isReadOnly}
              variant="outlined"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Nombre de Usuario *"
              value={formData.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              fullWidth
              required
              disabled={isReadOnly}
              variant="outlined"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Teléfono"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              fullWidth
              disabled={isReadOnly}
              variant="outlined"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" disabled={isReadOnly}>
              <InputLabel>Rol *</InputLabel>
              <Select
                value={formData.role_id}
                onChange={(e) => handleInputChange('role_id', e.target.value)}
                label="Rol *"
              >
                <MenuItem value={0}>Administrador</MenuItem>
                <MenuItem value={1}>Recepcionista</MenuItem>
                <MenuItem value={2}>Manager</MenuItem>
                <MenuItem value={3}>Mantenimiento</MenuItem>
                <MenuItem value={4}>Limpieza</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {mode === 'create' && (
            <Grid size={12}>
              <TextField
                label="Contraseña *"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                fullWidth
                required
                variant="outlined"
                helperText="La contraseña es requerida para crear un nuevo usuario"
              />
            </Grid>
          )}

          {mode === 'edit' && (
            <Grid size={12}>
              <TextField
                label="Nueva Contraseña (opcional)"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                fullWidth
                variant="outlined"
                helperText="Deje en blanco para mantener la contraseña actual"
              />
            </Grid>
          )}

          <Grid size={12}>
            <FormControlLabel
              control={
                <Switch
                  checked={formData.is_active}
                  onChange={(e) => handleInputChange('is_active', e.target.checked)}
                  disabled={isReadOnly}
                />
              }
              label="Usuario Activo"
            />
          </Grid>

          {employee && mode === 'view' && (
            <Grid size={12}>
              <Typography variant="body2" color="text.secondary">
                Creado el: {new Date(employee.created_at).toLocaleDateString('es-ES')}
              </Typography>
            </Grid>
          )}
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #e0e0e0' }}>
        <Button
          onClick={onClose}
          color="inherit"
          variant="outlined"
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            px: 3
          }}
        >
          {mode === 'view' ? 'Cerrar' : 'Cancelar'}
        </Button>
        
        {mode !== 'view' && (
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={isLoading}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              px: 3,
              position: 'relative'
            }}
          >
            {isLoading && (
              <CircularProgress
                size={20}
                sx={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  marginLeft: '-10px',
                  marginTop: '-10px',
                }}
              />
            )}
            {!isLoading && (mode === 'create' ? 'Crear Empleado' : 'Guardar Cambios')}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default StaffFormModal;
