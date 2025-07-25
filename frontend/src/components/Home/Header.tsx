'use client'
import React from 'react';
import { AppBar, Toolbar, Button, Box } from '@mui/material';
import Link from 'next/link';

export default function Header() {
  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        backgroundColor: 'rgba(33, 150, 243, 0.9)', 
        boxShadow: 'none',
        backdropFilter: 'blur(10px)'
      }}
    >
      <Toolbar className="justify-between max-w-7xl mx-auto w-full px-4">
        <Link href="/" className="text-2xl font-bold text-white hover:text-blue-200 transition-colors">
          Innaly
        </Link>
        <Box className="flex items-center space-x-4">
          <Box className="hidden md:flex space-x-8">
            <Link href="/customer/rooms" passHref>
              <Button 
                sx={{ 
                  color: 'white', 
                  fontWeight: 500,
                  textTransform: 'none',
                  fontSize: '16px',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  }
                }}
              >
                Habitaciones
              </Button>
            </Link>
            <Link href="/customer/mis-reservas" passHref>
              <Button 
                sx={{ 
                  color: 'white', 
                  fontWeight: 500,
                  textTransform: 'none',
                  fontSize: '16px',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  }
                }}
              >
                Mis Reservas
              </Button>
            </Link>
            <Button 
              sx={{ 
                color: 'white', 
                fontWeight: 500,
                textTransform: 'none',
                fontSize: '16px',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              Servicios
            </Button>
            <Button 
              sx={{ 
                color: 'white', 
                fontWeight: 500,
                textTransform: 'none',
                fontSize: '16px',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              Contacto
            </Button>
          </Box>
          
          {/* Botones de Login y Registro */}
          <Box className="flex items-center space-x-3">
            <Link href="/login" passHref>
              <Button 
                variant="outlined"
                sx={{ 
                  color: 'white', 
                  borderColor: 'white',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '14px',
                  px: 3,
                  py: 1,
                  borderRadius: '8px',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'white'
                  }
                }}
              >
                Iniciar Sesión
              </Button>
            </Link>
            
            <Link href="/register" passHref>
              <Button 
                variant="contained"
                sx={{ 
                  backgroundColor: 'white',
                  color: '#1976d2',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '14px',
                  px: 3,
                  py: 1,
                  borderRadius: '8px',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    transform: 'translateY(-1px)'
                  },
                  transition: 'all 0.2s ease-in-out'
                }}
              >
                Registrarse
              </Button>
            </Link>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
