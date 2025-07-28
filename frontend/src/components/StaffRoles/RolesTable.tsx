'use client';

import React, { useState } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  IconButton,
  Box,
  Alert,
  CircularProgress
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import RoleFormModal from './RoleFormModal';
import { 
  useGetAllRolesQuery
} from '@/store/store';

interface Role {
  role_id: number;
  role_name: string;
}

interface RolesTableProps {
  onAddRole?: () => void;
}

const RolesTable: React.FC<RolesTableProps> = ({ onAddRole }) => {
  const { data: rolesData, isLoading, error } = useGetAllRolesQuery();
  
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('view');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const roles = rolesData?.roles || [];

  const handleViewRole = (role: Role) => {
    setSelectedRole(role);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleEditRole = (role: Role) => {
    setSelectedRole(role);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRole(null);
  };

  const getRoleDescription = (roleId: number, roleName: string) => {
    // Generar descripciones dinámicas basadas en el nombre del rol
    const lowerName = roleName.toLowerCase();
    
    if (lowerName.includes('admin')) {
      return 'Acceso completo al sistema, gestión de usuarios y configuración';
    } else if (lowerName.includes('recepcion')) {
      return 'Gestión de reservas, check-in/check-out, atención al cliente';
    } else if (lowerName.includes('manager')) {
      return 'Supervisión de operaciones, reportes y gestión de personal';
    } else if (lowerName.includes('mantenimiento')) {
      return 'Gestión de mantenimiento y reparaciones de habitaciones';
    } else if (lowerName.includes('limpieza')) {
      return 'Servicios de limpieza y housekeeping';
    } else {
      return `Rol personalizado: ${roleName}`;
    }
  };

  if (isLoading) {
    return (
      <Paper elevation={2} sx={{ borderRadius: 3, p: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Cargando roles...</Typography>
      </Paper>
    );
  }

  if (error) {
    return (
      <Paper elevation={2} sx={{ borderRadius: 3, p: 3 }}>
        <Alert severity="error">Error al cargar los roles</Alert>
      </Paper>
    );
  }

  return (
    <>
      <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Nombre del Rol</strong></TableCell>
                <TableCell><strong>Descripción</strong></TableCell>
                <TableCell align="center"><strong>Acciones</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {roles.map((role) => (
                <TableRow key={role.role_id} hover>
                  <TableCell>
                    <Chip 
                      label={role.role_id} 
                      color="primary" 
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {role.role_name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                      sx={{ maxWidth: 300 }}
                    >
                      {getRoleDescription(role.role_id, role.role_name)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <IconButton
                        onClick={() => handleViewRole(role)}
                        color="info"
                        size="small"
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton
                        onClick={() => handleEditRole(role)}
                        color="primary"
                        size="small"
                      >
                        <EditIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
              {roles.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">
                      No hay roles registrados
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Modal para CRUD de roles */}
      <RoleFormModal
        open={isModalOpen}
        onClose={closeModal}
        role={selectedRole}
        mode={modalMode}
      />
    </>
  );
};

export default RolesTable;
