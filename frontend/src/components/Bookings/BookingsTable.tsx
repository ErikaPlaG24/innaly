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
  IconButton,
  Box
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';

interface Booking {
  id: number;
  huesped: string;
  fecha: string;
  estado: 'Pendiente' | 'Confirmada' | 'Cancelada';
}

interface BookingsTableProps {
  bookings: Booking[];
}

const BookingsTable: React.FC<BookingsTableProps> = ({ bookings }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmada':
        return { backgroundColor: '#4caf50', color: 'white' };
      case 'Pendiente':
        return { backgroundColor: '#ff9800', color: 'white' };
      case 'Cancelada':
        return { backgroundColor: '#f44336', color: 'white' };
      default:
        return { backgroundColor: '#9e9e9e', color: 'white' };
    }
  };

  return (
    <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#e3f2fd' }}>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                ID del huésped
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Huésped
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Fecha
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Estado
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }} align="center">
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking, index) => (
              <TableRow
                key={booking.id}
                sx={{
                  backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                  '&:hover': {
                    backgroundColor: '#e3f2fd'
                  }
                }}
              >
                <TableCell sx={{ fontFamily: 'monospace', color: '#1976d2', fontWeight: 'bold' }}>
                  {booking.id}
                </TableCell>
                <TableCell sx={{ color: '#333' }}>
                  {booking.huesped}
                </TableCell>
                <TableCell sx={{ color: '#666' }}>
                  {booking.fecha}
                </TableCell>
                <TableCell>
                  <Chip
                    label={booking.estado}
                    size="small"
                    sx={getStatusColor(booking.estado)}
                  />
                </TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                    <IconButton
                      size="small"
                      sx={{
                        color: '#2196f3',
                        '&:hover': {
                          backgroundColor: '#e3f2fd'
                        }
                      }}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      sx={{
                        color: '#ff9800',
                        '&:hover': {
                          backgroundColor: '#fff3e0'
                        }
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default BookingsTable;
