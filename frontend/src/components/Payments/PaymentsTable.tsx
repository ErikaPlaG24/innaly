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
  Box,
  Typography
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';

interface Payment {
  estado: 'Pendiente' | 'Completado' | 'Reembolsado';
  monto: number;
  metodo: string;
  reserva: string;
}

interface PaymentsTableProps {
  payments: Payment[];
}

const PaymentsTable: React.FC<PaymentsTableProps> = ({ payments }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completado':
        return { backgroundColor: '#4caf50', color: 'white' };
      case 'Pendiente':
        return { backgroundColor: '#ff9800', color: 'white' };
      case 'Reembolsado':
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
                Estado
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Monto
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Método
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Reserva asociada
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }} align="center">
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {payments.map((payment, index) => (
              <TableRow
                key={`${payment.reserva}-${payment.monto}`}
                sx={{
                  backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                  '&:hover': {
                    backgroundColor: '#e3f2fd'
                  }
                }}
              >
                <TableCell>
                  <Chip
                    label={payment.estado}
                    size="small"
                    sx={getStatusColor(payment.estado)}
                  />
                </TableCell>
                <TableCell>
                  <Typography
                    sx={{
                      fontFamily: 'monospace',
                      color: '#1976d2',
                      fontWeight: 'bold'
                    }}
                  >
                    ${payment.monto.toLocaleString()}
                  </Typography>
                </TableCell>
                <TableCell sx={{ color: '#333' }}>
                  {payment.metodo}
                </TableCell>
                <TableCell sx={{ color: '#333', fontFamily: 'monospace' }}>
                  {payment.reserva}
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

export default PaymentsTable;
