'use client'
import React from 'react';
import { AppBar, Toolbar, Button, Box } from '@mui/material';
import Link from 'next/link';

export default function RegisterHeader() {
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
        <Link href="/" className="text-2xl font-bold text-white no-underline">
          Innaly
        </Link>
        <Box className="flex space-x-4">
          <Link href="/login" passHref>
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
              Ya tengo cuenta
            </Button>
          </Link>
          <Link href="/" passHref>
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
              Volver al inicio
            </Button>
          </Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
