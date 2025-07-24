'use client'
import { Box, Typography, Paper } from '@mui/material';

interface StayDatesProps {
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  checkInTime: string;
  checkOutTime: string;
}

export default function StayDates({ 
  checkInDate, 
  checkOutDate, 
  nights, 
  checkInTime, 
  checkOutTime 
}: StayDatesProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
        Fechas de estadía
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
              Fecha de entrada
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {checkInDate}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Fecha de salida
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {checkOutDate}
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
        </Box>
        
        <Box>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Horario de check-in/out
          </Typography>
          <Typography variant="body1" fontWeight={600}>
            Check-in: {checkInTime} / Check-out: {checkOutTime}
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
