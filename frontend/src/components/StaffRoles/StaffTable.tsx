'use client';

import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Typography,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  CircularProgress,
  Alert
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import StaffFormModal from './StaffFormModal';
import { useDeleteUserMutation, useGetAllRolesQuery } from '@/store/store';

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

interface StaffTableProps {
  employees: Employee[];
  isLoading: boolean;
  error: any;
  onDataChange?: () => void; // Callback para refrescar datos
}

const StaffTable: React.FC<StaffTableProps> = ({
  employees,
  isLoading,
  error,
  onDataChange
}) => {
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('view');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);

  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();
  const { data: rolesData } = useGetAllRolesQuery();
  const roles = rolesData?.roles || [];

  const handleEdit = (employee: Employee) => {
    setSelectedEmployee(employee);
    setModalMode('edit');
    setFormModalOpen(true);
  };

  const handleView = (employee: Employee) => {
    setSelectedEmployee(employee);
    setModalMode('view');
    setFormModalOpen(true);
  };

  const handleDeleteClick = (employee: Employee) => {
    // Prevenir eliminación de administradores
    if (employee.role_id === 0) {
      alert('No se puede eliminar un administrador por seguridad del sistema.');
      return;
    }
    setEmployeeToDelete(employee);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (employeeToDelete) {
      try {
        await deleteUser(employeeToDelete.user_id).unwrap();
        setDeleteDialogOpen(false);
        setEmployeeToDelete(null);
        // Refrescar datos después de eliminar
        if (onDataChange) {
          onDataChange();
        }
      } catch (error) {
        console.error('Error al eliminar empleado:', error);
      }
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setEmployeeToDelete(null);
  };

  const getRoleDisplay = (role_id: number) => {
    const role = roles.find(r => r.role_id === role_id);
    return role ? role.role_name : 'Sin rol';
  };

  const getRoleColor = (role_id: number) => {
    const role = roles.find(r => r.role_id === role_id);
    if (!role) return 'default';
    
    // Asignar colores basados en el nombre del rol
    const roleName = role.role_name.toLowerCase();
    if (roleName.includes('admin')) return 'error';
    if (roleName.includes('recepcion')) return 'primary';
    if (roleName.includes('manager')) return 'secondary';
    if (roleName.includes('mantenimiento')) return 'warning';
    if (roleName.includes('limpieza')) return 'info';
    return 'default';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        Error al cargar empleados: {error?.data?.message || error?.message || 'Error desconocido'}
      </Alert>
    );
  }

  if (!employees || employees.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6" color="textSecondary">
          No hay empleados registrados
        </Typography>
      </Paper>
    );
  }

  return (
    <>
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Nombre</strong></TableCell>
              <TableCell><strong>Apellido</strong></TableCell>
              <TableCell><strong>Usuario</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Teléfono</strong></TableCell>
              <TableCell><strong>Rol</strong></TableCell>
              <TableCell><strong>Estado</strong></TableCell>
              <TableCell><strong>Fecha de Registro</strong></TableCell>
              <TableCell><strong>Acciones</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={employee.user_id} hover>
                <TableCell>
                  <Typography variant="body2" fontFamily="monospace">
                    {employee.user_id.substring(0, 8)}...
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight="bold">
                    {employee.first_name}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight="bold">
                    {employee.last_name}
                  </Typography>
                </TableCell>
                <TableCell>{employee.username}</TableCell>
                <TableCell>{employee.email}</TableCell>
                <TableCell>{employee.phone || 'N/A'}</TableCell>
                <TableCell>
                  <Chip
                    label={getRoleDisplay(employee.role_id)}
                    color={getRoleColor(employee.role_id)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={employee.is_active ? 'Activo' : 'Inactivo'}
                    color={employee.is_active ? 'success' : 'default'}
                    size="small"
                  />
                </TableCell>
                <TableCell>{formatDate(employee.created_at)}</TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton
                      size="small"
                      onClick={() => handleView(employee)}
                      sx={{ color: '#2196f3' }}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleEdit(employee)}
                      sx={{ color: '#ff9800' }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDeleteClick(employee)}
                      sx={{ 
                        color: employee.role_id === 0 ? '#ccc' : '#f44336',
                        cursor: employee.role_id === 0 ? 'not-allowed' : 'pointer'
                      }}
                      disabled={employee.role_id === 0}
                      title={employee.role_id === 0 ? 'No se puede eliminar un administrador' : 'Eliminar usuario'}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Modal de formulario */}
      <StaffFormModal
        open={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setSelectedEmployee(null);
        }}
        employee={selectedEmployee}
        mode={modalMode}
        onSuccess={onDataChange}
      />

      {/* Dialog de confirmación de eliminación */}
      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Estás seguro de que deseas eliminar este empleado? Esta acción no se puede deshacer.
          </DialogContentText>
          {employeeToDelete && (
            <Box sx={{ mt: 2, p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
              <Typography variant="subtitle2">
                <strong>Nombre:</strong> {employeeToDelete.first_name} {employeeToDelete.last_name}
              </Typography>
              <Typography variant="subtitle2">
                <strong>Usuario:</strong> {employeeToDelete.username}
              </Typography>
              <Typography variant="subtitle2">
                <strong>Email:</strong> {employeeToDelete.email}
              </Typography>
              <Typography variant="subtitle2">
                <strong>Rol:</strong> {getRoleDisplay(employeeToDelete.role_id)}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel} disabled={isDeleting}>
            Cancelar
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={isDeleting}
            startIcon={isDeleting ? <CircularProgress size={16} /> : null}
          >
            {isDeleting ? 'Eliminando...' : 'Eliminar'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default StaffTable;
