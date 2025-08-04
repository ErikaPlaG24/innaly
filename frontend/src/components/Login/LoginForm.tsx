'use client'
import { TextField, Button, Paper, Typography, Box, Alert, CircularProgress } from '@mui/material';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import Link from 'next/link';
import { useLoginMutation, useLazyGetGuestByEmailQuery } from '@/store/store';
import { loginStart, loginSuccess, loginFailure } from '@/store/slices/authSlice';

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  
  const router = useRouter();
  const dispatch = useDispatch();
  
  const [login, { isLoading }] = useLoginMutation();
  const [triggerGetGuest, { isLoading: isGuestLoading }] = useLazyGetGuestByEmailQuery();

  // URL de imagen de hotel para el fondo
  const backgroundImageUrl = 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Por favor, completa todos los campos');
      return;
    }

    try {
      dispatch(loginStart());
      
      // Login con email y password
      const loginResult = await login({
        email: formData.email.trim(),
        password: formData.password.trim(),
      }).unwrap();

      console.log('Login result:', loginResult);

      // Verificar qué tipo de usuario se logueó
      if (loginResult?.message === "Inicio de sesión exitoso") {
        if (loginResult?.userType === "staff" && loginResult?.user) {
          // Es un usuario staff (admin/staff)
          if (typeof window !== 'undefined') {
            localStorage.setItem('user_data', JSON.stringify(loginResult.user));
            localStorage.setItem('user_type', 'staff');
            localStorage.setItem('auth_token', 'authenticated');
          }

          dispatch(loginSuccess({
            user: loginResult.user,
            userType: 'staff',
            token: 'authenticated'
          }));

          // Redirigir al dashboard de admin
          router.push('/admin/dashboard');
        } else if (loginResult?.userType === "guest" && loginResult?.guest) {
          // Es un huésped (guest)
          if (typeof window !== 'undefined') {
            localStorage.setItem('guest_data', JSON.stringify(loginResult.guest));
            localStorage.setItem('user_type', 'guest');
            localStorage.setItem('auth_token', 'authenticated');
          }

          dispatch(loginSuccess({
            guest: loginResult.guest,
            userType: 'guest',
            token: 'authenticated'
          }));

          // Redirigir a la página principal para huéspedes
          router.push('/');
        } else {
          throw new Error('Tipo de usuario no válido');
        }
      } else {
        throw new Error('Credenciales incorrectas');
      }
    } catch (err: any) {
      console.error('Login error:', err);
      const errorMessage = err?.data?.message || err?.message || 'Error en el inicio de sesión';
      setError(errorMessage);
      dispatch(loginFailure(errorMessage));
    }
  };

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Imagen de fondo */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${backgroundImageUrl}')`,
          zIndex: 1
        }}
      />
      
      {/* Contenido del formulario */}
      <div className="relative z-10 w-full max-w-md px-4">
        <Paper 
          elevation={12}
          sx={{ 
            p: 4,
            borderRadius: '16px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
          }}
        >
          {/* Logo/Título */}
          <Box className="text-center mb-8">
            <Typography 
              variant="h3" 
              component="h1" 
              sx={{
                fontWeight: 'bold',
                color: '#1976d2',
                mb: 1
              }}
            >
              Innaly
            </Typography>
            <Typography 
              variant="h5" 
              component="h2" 
              sx={{
                fontWeight: 600,
                color: '#333',
                mb: 3
              }}
            >
              Iniciar Sesión
            </Typography>
          </Box>

          {/* Formulario */}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                  borderRadius: '12px' 
                }}
              >
                {error}
              </Alert>
            )}
            
            <TextField 
              label="Email" 
              type="text"
              value={formData.email}
              onChange={handleInputChange('email')}
              fullWidth
              required
              disabled={isLoading || isGuestLoading}
              variant="outlined"
              autoComplete="email"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  '&:hover fieldset': {
                    borderColor: '#1976d2',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#1976d2',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#1976d2',
                },
                '& .MuiFormHelperText-root': {
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontSize: '0.75rem'
                }
              }}
            />
            
            <TextField 
              label="Contraseña" 
              type="password"
              value={formData.password}
              onChange={handleInputChange('password')}
              fullWidth
              required
              disabled={isLoading || isGuestLoading}
              variant="outlined"
              autoComplete="current-password"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  '&:hover fieldset': {
                    borderColor: '#1976d2',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#1976d2',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#1976d2',
                }
              }}
            />
            
            <Button 
              type="submit"
              variant="contained" 
              fullWidth
              size="large"
              disabled={isLoading || isGuestLoading}
              startIcon={(isLoading || isGuestLoading) ? <CircularProgress size={20} color="inherit" /> : null}
              sx={{ 
                backgroundColor: '#1976d2',
                py: 1.5,
                fontSize: '16px',
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                '&:hover': {
                  backgroundColor: '#1565c0',
                  boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
                  transform: 'translateY(-1px)'
                },
                '&:disabled': {
                  backgroundColor: '#ccc',
                  transform: 'none'
                },
                transition: 'all 0.2s ease-in-out'
              }}
            >
              {(isLoading || isGuestLoading) ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </Button>
          </Box>

          {/* Enlaces adicionales */}
          <Box className="text-center mt-6">
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#666',
                '& a': {
                  color: '#1976d2',
                  textDecoration: 'none',
                  fontWeight: 500,
                  '&:hover': {
                    textDecoration: 'underline'
                  }
                }
              }}
            >
              ¿No tienes cuenta? <Link href="/register">Regístrate aquí</Link>
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#666',
                mt: 1,
                '& a': {
                  color: '#1976d2',
                  textDecoration: 'none',
                  fontWeight: 500,
                  '&:hover': {
                    textDecoration: 'underline'
                  }
                }
              }}
            >
            </Typography>
          </Box>
        </Paper>
      </div>
    </section>
  );
}
