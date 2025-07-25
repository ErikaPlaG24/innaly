'use client'
import { TextField, Button, Paper, Typography, Box } from '@mui/material';
import { useState } from 'react';
import Link from 'next/link';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // URL de imagen de hotel para el fondo
  const backgroundImageUrl = 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes manejar la lógica de login
    console.log('Login attempt:', { username, password });
    
    // Simulación de login exitoso - redirigir al dashboard
    if (username && password) {
      window.location.href = '/dashboard';
    }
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
          <form onSubmit={handleSubmit} className="space-y-6">
            <TextField 
              label="Usuario" 
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              fullWidth
              required
              variant="outlined"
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
                mb: 3
              }}
            />
            
            <TextField 
              label="Contraseña" 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
              variant="outlined"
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
                mb: 4
              }}
            />
            
            <Button 
              type="submit"
              variant="contained" 
              fullWidth
              size="large"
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
                transition: 'all 0.2s ease-in-out'
              }}
            >
              Iniciar Sesión
            </Button>
          </form>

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
              <a href="/forgot-password">¿Olvidaste tu contraseña?</a>
            </Typography>
          </Box>
        </Paper>
      </div>
    </section>
  );
}
