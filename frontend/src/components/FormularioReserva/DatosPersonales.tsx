'use client'
import { TextField, Typography, Box } from '@mui/material';

interface DatosPersonalesProps {
  formData: {
    nombre: string;
    apellidos: string;
    email: string;
  };
  onChange: (field: string, value: string) => void;
}

export default function DatosPersonales({ formData, onChange }: DatosPersonalesProps) {
  return (
    <Box 
      sx={{ 
        backgroundColor: 'rgba(66, 165, 245, 0.15)', // Azul más sólido pero transparente
        borderRadius: '16px',
        padding: { xs: 3, md: 4 },
        border: '2px solid rgba(66, 165, 245, 0.3)',
        maxWidth: '500px',
        margin: '0 auto',
        boxShadow: '0 4px 20px rgba(66, 165, 245, 0.1)'
      }}
    >
      <Typography 
        variant="h6" 
        component="h2" 
        sx={{ 
          textAlign: 'center',
          marginBottom: 3,
          fontWeight: 600,
          color: '#1565c0', // Azul más oscuro del tema
          fontSize: { xs: '16px', md: '18px' }
        }}
      >
        Datos personales del huésped
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <TextField
          label="Nombre"
          fullWidth
          variant="outlined"
          value={formData.nombre}
          onChange={(e) => onChange('nombre', e.target.value)}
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
            },
            '& .MuiInputLabel-root.Mui-focused': {
              color: '#1976d2'
            }
          }}
        />
        
        <TextField
          label="Apellidos"
          fullWidth
          variant="outlined"
          value={formData.apellidos}
          onChange={(e) => onChange('apellidos', e.target.value)}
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
            },
            '& .MuiInputLabel-root.Mui-focused': {
              color: '#1976d2'
            }
          }}
        />
        
        <TextField
          label="Correo electrónico"
          type="email"
          fullWidth
          variant="outlined"
          value={formData.email}
          onChange={(e) => onChange('email', e.target.value)}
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
            },
            '& .MuiInputLabel-root.Mui-focused': {
              color: '#1976d2'
            }
          }}
        />
      </Box>
    </Box>
  );
}
