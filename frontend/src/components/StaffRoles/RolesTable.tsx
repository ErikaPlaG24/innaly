'use client';

import React from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton
} from '@mui/material';
import { CheckCircle, RadioButtonUnchecked, Delete } from '@mui/icons-material';

type PermKey = 'ver' | 'crear' | 'editar' | 'eliminar';

interface Role {
  nombre: string;
  permisos: Record<PermKey, boolean>;
}

interface RolesTableProps {
  roles: Role[];
}

const RolesTable: React.FC<RolesTableProps> = ({ roles }) => {
  const permisosKeys: PermKey[] = ['ver', 'crear', 'editar', 'eliminar'];

  const getPermissionLabel = (key: PermKey) => {
    switch (key) {
      case 'ver':
        return 'Ver';
      case 'crear':
        return 'Crear';
      case 'editar':
        return 'Editar';
      case 'eliminar':
        return 'Eliminar';
      default:
        return key;
    }
  };

  return (
    <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#e3f2fd' }}>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2', minWidth: 150 }}>
                Rol
              </TableCell>
              {permisosKeys.map((perm) => (
                <TableCell
                  key={perm}
                  align="center"
                  sx={{ fontWeight: 'bold', color: '#1976d2', minWidth: 100 }}
                >
                  {getPermissionLabel(perm)}
                </TableCell>
              ))}
              <TableCell
                align="center"
                sx={{ fontWeight: 'bold', color: '#1976d2', minWidth: 100 }}
              >
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {roles.map((rol, index) => (
              <TableRow
                key={rol.nombre}
                sx={{
                  backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                  '&:hover': {
                    backgroundColor: '#e3f2fd'
                  }
                }}
              >
                <TableCell sx={{ fontWeight: 'bold', color: '#333' }}>
                  {rol.nombre}
                </TableCell>
                {permisosKeys.map((perm) => (
                  <TableCell key={perm} align="center">
                    {rol.permisos[perm] ? (
                      <CheckCircle sx={{ color: '#4caf50' }} />
                    ) : (
                      <RadioButtonUnchecked sx={{ color: '#e0e0e0' }} />
                    )}
                  </TableCell>
                ))}
                <TableCell align="center">
                  <IconButton
                    size="small"
                    sx={{
                      color: '#f44336',
                      '&:hover': {
                        backgroundColor: '#ffebee'
                      }
                    }}
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default RolesTable;
