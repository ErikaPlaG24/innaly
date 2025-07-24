'use client'
import { TextField, Typography, Box } from '@mui/material';

interface MetodoPagoProps {
  formData: {
    numeroTarjeta: string;
    fechaCaducidad: string;
    cvv: string;
  };
  onChange: (field: string, value: string) => void;
}

export default function MetodoPago({ formData, onChange }: MetodoPagoProps) {
  const handleTarjetaChange = (value: string) => {
    // Formatear número de tarjeta (agregar espacios cada 4 dígitos)
    const cleanValue = value.replace(/\s/g, '').replace(/\D/g, '');
    const formattedValue = cleanValue.replace(/(\d{4})(?=\d)/g, '$1 ');
    if (cleanValue.length <= 16) {
      onChange('numeroTarjeta', formattedValue);
    }
  };

  const handleFechaChange = (value: string) => {
    // Formatear fecha MM/YY
    const cleanValue = value.replace(/\D/g, '');
    let formattedValue = cleanValue;
    if (cleanValue.length >= 2) {
      formattedValue = cleanValue.slice(0, 2) + '/' + cleanValue.slice(2, 4);
    }
    if (cleanValue.length <= 4) {
      onChange('fechaCaducidad', formattedValue);
    }
  };

  const handleCvvChange = (value: string) => {
    // Solo números y máximo 3 dígitos
    const cleanValue = value.replace(/\D/g, '');
    if (cleanValue.length <= 3) {
      onChange('cvv', cleanValue);
    }
  };

  return (
    <Box 
      sx={{ 
        backgroundColor: 'rgba(66, 165, 245, 0.15)',
        borderRadius: '16px',
        padding: { xs: 3, md: 4 },
        border: '2px solid rgba(66, 165, 245, 0.3)',
        maxWidth: '500px',
        margin: '0 auto',
        boxShadow: '0 4px 20px rgba(66, 165, 245, 0.1)'
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box>
          <Typography 
            sx={{ 
              fontWeight: 600,
              color: '#1565c0',
              fontSize: '16px',
              marginBottom: 1
            }}
          >
            Número de tarjeta
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={formData.numeroTarjeta}
            onChange={(e) => handleTarjetaChange(e.target.value)}
            placeholder="1234 5678 9012 3456"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                backgroundColor: 'white',
                '&:hover': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#42a5f5'
                  }
                },
                '&.Mui-focused': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#1976d2'
                  }
                }
              }
            }}
          />
        </Box>
        
        <Box>
          <Typography 
            sx={{ 
              fontWeight: 600,
              color: '#1565c0',
              fontSize: '16px',
              marginBottom: 1
            }}
          >
            Fecha de caducidad
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={formData.fechaCaducidad}
            onChange={(e) => handleFechaChange(e.target.value)}
            placeholder="MM/YY"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                backgroundColor: 'white',
                '&:hover': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#42a5f5'
                  }
                },
                '&.Mui-focused': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#1976d2'
                  }
                }
              }
            }}
          />
        </Box>
        
        <Box>
          <Typography 
            sx={{ 
              fontWeight: 600,
              color: '#1565c0',
              fontSize: '16px',
              marginBottom: 1
            }}
          >
            CVV
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={formData.cvv}
            onChange={(e) => handleCvvChange(e.target.value)}
            placeholder="123"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                backgroundColor: 'white',
                '&:hover': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#42a5f5'
                  }
                },
                '&.Mui-focused': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#1976d2'
                  }
                }
              }
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
