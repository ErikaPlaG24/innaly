'use client'
import { Box, Typography, Paper, Chip } from '@mui/material';

interface CurrentReservationProps {
  guestName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  total: number;
  status: string;
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'completada':
      return 'success';
    case 'cancelada':
      return 'warning';
    case 'pagado':
      return 'success';
    default:
      return 'default';
  }
};

export default function CurrentReservation({
  guestName,
  checkIn,
  checkOut,
  nights,
  total,
  status
}: CurrentReservationProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', color: '#333', mb: 3 }}>
        Reserva actual
      </Typography>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: '16px',
          border: '1px solid #e0e0e0'
        }}
      >
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(6, 1fr)' },
          gap: 3,
          alignItems: 'center'
        }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Huésped principal
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {guestName}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Check-in
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {checkIn}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Check-out
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {checkOut}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Noches
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {nights} noches
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Total reserva
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              ${total.toFixed(2)}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Estado de pago
            </Typography>
            <Chip
              label={status}
              color={getStatusColor(status) as any}
              size="small"
              sx={{ borderRadius: '6px' }}
            />
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
