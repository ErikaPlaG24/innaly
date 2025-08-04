'use client'
import { TextField, Typography, Box } from '@mui/material';

interface DatosPersonalesProps {
  formData: {
    nombre: string;
    apellidos: string;
    email: string;
    telefono: string;
    fechaNacimiento: string;
    direccion: string;
  };
  onChange: (field: string, value: string) => void;
  errors?: { [key: string]: string };
}

export default function DatosPersonales({ formData, onChange, errors = {} }: DatosPersonalesProps) {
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
          error={!!errors.first_name}
          helperText={errors.first_name}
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
          error={!!errors.last_name}
          helperText={errors.last_name}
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
          error={!!errors.email}
          helperText={errors.email}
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
          label="Teléfono"
          type="tel"
          fullWidth
          variant="outlined"
          value={formData.telefono}
          onChange={(e) => onChange('telefono', e.target.value)}
          error={!!errors.phone}
          helperText={errors.phone}
          placeholder="Ej: +34 123 456 789"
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
          label="Fecha de nacimiento"
          type="date"
          fullWidth
          variant="outlined"
          value={formData.fechaNacimiento}
          onChange={(e) => onChange('fechaNacimiento', e.target.value)}
          error={!!errors.birthdate}
          helperText={errors.birthdate}
          InputLabelProps={{ shrink: true }}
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
          label="Dirección"
          fullWidth
          variant="outlined"
          multiline
          rows={2}
          value={formData.direccion}
          onChange={(e) => onChange('direccion', e.target.value)}
          error={!!errors.address}
          helperText={errors.address}
          placeholder="Calle, número, ciudad, código postal"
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
