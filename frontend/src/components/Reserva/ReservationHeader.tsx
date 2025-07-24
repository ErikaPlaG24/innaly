'use client'
import { Box, Typography, Chip } from '@mui/material';

interface ReservationHeaderProps {
  title: string;
  status: string;
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'confirmada':
      return 'success';
    case 'pendiente':
      return 'warning';
    case 'cancelada':
      return 'error';
    default:
      return 'default';
  }
};

export default function ReservationHeader({ title, status }: ReservationHeaderProps) {
  return (
    <Box sx={{ mb: 4 }}>
      {/* Title */}
      <Typography 
        variant="h4" 
        component="h1" 
        sx={{ 
          fontWeight: 'bold', 
          color: '#333',
          textAlign: 'center',
          mb: 3
        }}
      >
        {title}
      </Typography>

      {/* Status and Header Row */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        mb: 2
      }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#333' }}>
          Detalle de tu reserva
        </Typography>
        <Chip
          label={status}
          color={getStatusColor(status) as any}
          sx={{ 
            borderRadius: '6px',
            fontWeight: 'bold'
          }}
        />
      </Box>
    </Box>
  );
}
