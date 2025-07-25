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
  Chip,
  Button,
  Box
} from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';
import VisibilityIcon from '@mui/icons-material/Visibility';

interface Room {
  numero: number;
  tipo: string;
  estado: 'Available' | 'Maintenance' | 'Cleaning' | 'Occupied';
}

interface RoomsTableProps {
  rooms: Room[];
}

const RoomsTable: React.FC<RoomsTableProps> = ({ rooms }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return { backgroundColor: '#4caf50', color: 'white' };
      case 'Maintenance':
        return { backgroundColor: '#f44336', color: 'white' };
      case 'Cleaning':
        return { backgroundColor: '#ff9800', color: 'white' };
      case 'Occupied':
        return { backgroundColor: '#9e9e9e', color: 'white' };
      default:
        return { backgroundColor: '#9e9e9e', color: 'white' };
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Available':
        return 'Disponible';
      case 'Maintenance':
        return 'Mantenimiento';
      case 'Cleaning':
        return 'Limpieza';
      case 'Occupied':
        return 'Ocupada';
      default:
        return status;
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden', maxWidth: 800 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#e3f2fd' }}>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  Número
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  Tipo
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  Estado actual
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }} align="center">
                  Acción
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rooms.map((room, index) => (
                <TableRow
                  key={room.numero}
                  sx={{
                    backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                    '&:hover': {
                      backgroundColor: '#e3f2fd'
                    }
                  }}
                >
                  <TableCell>
                    <Box
                      sx={{
                        fontFamily: 'monospace',
                        color: '#1976d2',
                        fontWeight: 'bold',
                        fontSize: '1.1rem'
                      }}
                    >
                      {room.numero}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ color: '#333' }}>
                    {room.tipo}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={getStatusText(room.estado)}
                      size="small"
                      sx={getStatusColor(room.estado)}
                    />
                  </TableCell>
                  <TableCell align="center">
                    {room.estado === 'Maintenance' ? (
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<BuildIcon />}
                        sx={{
                          backgroundColor: '#2196f3',
                          '&:hover': {
                            backgroundColor: '#1976d2'
                          },
                          fontSize: '0.75rem',
                          px: 2
                        }}
                      >
                        Marcar mantenimiento
                      </Button>
                    ) : (
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<VisibilityIcon />}
                        sx={{
                          backgroundColor: '#2196f3',
                          '&:hover': {
                            backgroundColor: '#1976d2'
                          },
                          fontSize: '0.75rem',
                          px: 2
                        }}
                      >
                        Ver detalles
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default RoomsTable;
