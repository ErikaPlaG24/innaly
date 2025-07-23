'use client'
import React from 'react';
import { AppBar, Toolbar, Button, Box } from '@mui/material';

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
        <h1 className="text-2xl font-bold text-white">Innaly</h1>
        <Box className="hidden md:flex space-x-8">
          {['Habitaciones', 'Servicios', 'Testimonios', 'Contacto'].map((text) => (
            <Button 
              key={text} 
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
              {text}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
