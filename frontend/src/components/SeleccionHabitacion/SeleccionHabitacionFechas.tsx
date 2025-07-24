'use client'
import { TextField, Typography, Box, MenuItem } from '@mui/material';

interface SeleccionHabitacionFechasProps {
  formData: {
    tipoHabitacion: string;
    fechaLlegada: string;
    fechaSalida: string;
  };
  onChange: (field: string, value: string) => void;
}

const tiposHabitacion = [
  { value: '', label: 'Selecciona un tipo' },
  { value: 'estandar', label: 'Habitación Estándar' },
  { value: 'deluxe', label: 'Habitación Deluxe' },
  { value: 'suite', label: 'Suite Premium' },
  { value: 'suite-presidencial', label: 'Suite Presidencial' }
];

export default function SeleccionHabitacionFechas({ formData, onChange }: SeleccionHabitacionFechasProps) {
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
            Tipo de habitación
          </Typography>
          <TextField
            select
            fullWidth
            variant="outlined"
            value={formData.tipoHabitacion}
            onChange={(e) => onChange('tipoHabitacion', e.target.value)}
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
          >
            {tiposHabitacion.map((option) => (
              <MenuItem 
                key={option.value} 
                value={option.value}
                disabled={option.value === ''}
                sx={{
                  '&:hover': {
                    backgroundColor: 'rgba(66, 165, 245, 0.1)'
                  }
                }}
              >
                {option.label}
              </MenuItem>
            ))}
          </TextField>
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
            Fecha de llegada
          </Typography>
          <TextField
            type="date"
            fullWidth
            variant="outlined"
            value={formData.fechaLlegada}
            onChange={(e) => onChange('fechaLlegada', e.target.value)}
            InputLabelProps={{
              shrink: true,
            }}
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
            Fecha de salida
          </Typography>
          <TextField
            type="date"
            fullWidth
            variant="outlined"
            value={formData.fechaSalida}
            onChange={(e) => onChange('fechaSalida', e.target.value)}
            InputLabelProps={{
              shrink: true,
            }}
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
