'use client'
import { Box, Typography, Paper } from '@mui/material';

interface GuestInfoProps {
  primaryGuestName: string;
  email: string;
  phone: string;
  specialNotes?: string;
}

export default function GuestInfo({ 
  primaryGuestName, 
  email, 
  phone, 
  specialNotes 
}: GuestInfoProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
        Huéspedes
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
          mb: specialNotes ? 3 : 0
        }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Nombre principal
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {primaryGuestName}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Correo electrónico
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {email}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Teléfono
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {phone}
            </Typography>
          </Box>
        </Box>
        
        {specialNotes && (
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Notas especiales
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {specialNotes}
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
