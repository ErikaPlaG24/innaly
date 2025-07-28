'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
  Alert
} from '@mui/material';
import { 
  useCreateRoleMutation,
  useUpdateRoleMutation 
} from '@/store/store';

interface Role {
  role_id: number;
  role_name: string;
}

interface RoleFormModalProps {
  open: boolean;
  onClose: () => void;
  role: Role | null;
  mode: 'create' | 'edit' | 'view';
}

const RoleFormModal: React.FC<RoleFormModalProps> = ({
  open,
  onClose,
  role,
  mode
}) => {
  const [formData, setFormData] = useState({
    role_name: ''
  });

  const [error, setError] = useState('');
  const [createRole, { isLoading: isCreating }] = useCreateRoleMutation();
  const [updateRole, { isLoading: isUpdating }] = useUpdateRoleMutation();

  useEffect(() => {
    if (role && (mode === 'edit' || mode === 'view')) {
      setFormData({
        role_name: role.role_name
      });
    } else {
      setFormData({
        role_name: ''
      });
    }
    setError('');
  }, [role, mode, open]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {
    try {
      setError('');
      
      if (!formData.role_name.trim()) {
        setError('El nombre del rol es obligatorio');
        return;
      }

      if (mode === 'create') {
        await createRole({
          role_name: formData.role_name.trim()
        }).unwrap();
      } else if (mode === 'edit' && role) {
        await updateRole({
          roleId: role.role_id,
          role_name: formData.role_name.trim()
        }).unwrap();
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
        return 'Crear Nuevo Rol';
      case 'edit':
        return 'Editar Rol';
      case 'view':
        return 'Ver Detalles del Rol';
      default:
        return 'Rol';
    }
  };

  const isLoading = isCreating || isUpdating;
  const isReadOnly = mode === 'view';

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="sm"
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
          backgroundColor: '#2196f3',
          color: 'white',
          py: 2,
          px: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
          {getTitle()}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        <Stack spacing={3}>
          {error && (
            <Alert severity="error" onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {role && (mode === 'edit' || mode === 'view') && (
            <TextField
              label="ID del Rol"
              value={role.role_id}
              fullWidth
              disabled
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#f5f5f5'
                }
              }}
            />
          )}

          <TextField
            label="Nombre del Rol"
            value={formData.role_name}
            onChange={(e) => handleInputChange('role_name', e.target.value)}
            fullWidth
            required
            disabled={isReadOnly}
            variant="outlined"
            placeholder="Ej: Administrador, Recepcionista, Manager"
            inputProps={{ maxLength: 20 }}
            helperText={`${formData.role_name.length}/20 caracteres`}
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button
          onClick={onClose}
          variant="outlined"
        >
          {mode === 'view' ? 'Cerrar' : 'Cancelar'}
        </Button>
        
        {mode !== 'view' && (
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={isLoading}
          >
            {isLoading ? 'Guardando...' : (mode === 'create' ? 'Crear Rol' : 'Guardar Cambios')}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default RoleFormModal;
