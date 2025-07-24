'use client'
import { Box, Typography, Paper } from '@mui/material';

interface ReservationInfoProps {
  reservationCode: string;
  reservationDate: string;
  status: string;
  paymentMethod: string;
}

export default function ReservationInfo({ 
  reservationCode, 
  reservationDate, 
  status, 
  paymentMethod 
}: ReservationInfoProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
        Información de la reserva
      </Typography>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: '12px',
          border: '1px solid #e0e0e0'
        }}
      >
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
          mb: 3
        }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Código de reserva
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {reservationCode}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Fecha de reserva
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {reservationDate}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Estado
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {status}
            </Typography>
          </Box>
        </Box>
        <Box>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Método de pago
          </Typography>
          <Typography variant="body1" fontWeight={600}>
            {paymentMethod}
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
