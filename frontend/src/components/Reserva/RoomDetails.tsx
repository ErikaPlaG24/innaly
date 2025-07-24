'use client'
import { Box, Typography, Paper } from '@mui/material';

interface RoomDetailsProps {
  roomType: string;
  capacity: string;
  bedType: string;
  services: string;
  image?: string;
}

export default function RoomDetails({ 
  roomType, 
  capacity, 
  bedType, 
  services,
  image 
}: RoomDetailsProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
        Detalles de la habitación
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
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 3,
          alignItems: 'start'
        }}>
          {/* Room Image */}
          <Box
            sx={{
              width: '100%',
              height: '200px',
              backgroundColor: '#f5f5f5',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage: image ? `url(${image})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            {!image && (
              <Typography variant="body2" color="text.secondary">
                Imagen de la habitación
              </Typography>
            )}
          </Box>

          {/* Room Details */}
          <Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Tipo de habitación
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {roomType}
              </Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Capacidad
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {capacity}
              </Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Cama
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {bedType}
              </Typography>
            </Box>

            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Servicios incluidos
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {services}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
