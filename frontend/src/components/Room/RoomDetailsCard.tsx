'use client'
import { Box, Typography, Paper, Chip } from '@mui/material';

interface RoomAmenity {
  icon: React.ReactElement;
  name: string;
}

interface RoomDetailsCardProps {
  type: string;
  floor: number;
  capacity: string;
  size: string;
  bedType: string;
  pricePerNight: number;
  description: string;
  amenities: RoomAmenity[];
}

export default function RoomDetailsCard({
  type,
  floor,
  capacity,
  size,
  bedType,
  pricePerNight,
  description,
  amenities
}: RoomDetailsCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        mb: 4,
        borderRadius: '16px',
        border: '1px solid #e0e0e0'
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
        {/* Room Image */}
        <Box sx={{ flex: { xs: '1', md: '0 0 50%' } }}>
          <Box
            sx={{
              width: '100%',
              height: '400px',
              backgroundColor: '#e8f4f8',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              backgroundImage: `
                linear-gradient(45deg, #e8f4f8 0%, #d4e6f1 100%),
                repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 10px,
                  rgba(255,255,255,0.1) 10px,
                  rgba(255,255,255,0.1) 20px
                )
              `,
              '&::before': {
                content: '""',
                position: 'absolute',
                top: '20px',
                left: '20px',
                right: '20px',
                bottom: '20px',
                backgroundColor: 'rgba(255,255,255,0.8)',
                borderRadius: '8px',
                border: '2px solid #e0e0e0'
              }
            }}
          >
            <Box sx={{ 
              position: 'relative', 
              zIndex: 1, 
              textAlign: 'center',
              color: '#666'
            }}>
              <Box sx={{ 
                width: '80px', 
                height: '60px', 
                backgroundColor: '#f5f5f5',
                borderRadius: '8px',
                margin: '0 auto 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #e0e0e0'
              }}>
                🏨
              </Box>
              <Typography variant="body2" color="text.secondary">
                Imagen de la habitación
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Room Info */}
        <Box sx={{ flex: 1 }}>
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 3
          }}>
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Tipo de habitación
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {type}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Piso
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {floor}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Capacidad
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {capacity}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Tamaño
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {size}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Cama
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {bedType}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Precio por noche
              </Typography>
              <Typography variant="h6" fontWeight={600} color="primary">
                ${pricePerNight.toFixed(2)}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mt: 3 }}>
            <Typography variant="body1" color="text.secondary" paragraph>
              {description}
            </Typography>
          </Box>

          {/* Amenities */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Servicios incluidos
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {amenities.map((amenity, index) => (
                <Chip
                  key={index}
                  icon={amenity.icon}
                  label={amenity.name}
                  variant="outlined"
                  sx={{
                    borderRadius: '8px',
                    '& .MuiChip-icon': {
                      color: '#2196f3'
                    }
                  }}
                />
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Paper>
  );
}
