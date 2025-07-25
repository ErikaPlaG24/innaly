'use client'
import React, { useState } from 'react';
import { Paper, Typography, Container } from '@mui/material';
import { useRouter } from 'next/navigation';
import DatosPersonales from '@/components/FormularioReserva/DatosPersonales';
import SiguienteButton from '@/components/FormularioReserva/SiguienteButton';

interface FormData {
  nombre: string;
  apellidos: string;
  email: string;
}

export default function FormularioReserva() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    apellidos: '',
    email: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSiguiente = () => {
    if (!isFormValid) {
      alert('Por favor completa todos los campos');
      return;
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Por favor ingresa un email válido');
      return;
    }

    // Guardar datos en localStorage
    localStorage.setItem('datosPersonales', JSON.stringify(formData));
    
    // Navegar al siguiente paso
    router.push('/customer/metodoPago');
  };

  const isFormValid = formData.nombre.trim() && formData.apellidos.trim() && formData.email.trim();

  return (
    <Container maxWidth="sm" className="py-12">
      <div className="min-h-[70vh] flex flex-col justify-center">
        <Typography 
          variant="h3" 
          component="h1" 
          sx={{ 
            textAlign: 'center',
            marginBottom: 4,
            fontSize: { xs: '28px', md: '32px' },
            color: 'white',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}
        >
          Formulario de reserva
        </Typography>
        
        <Paper 
          elevation={12}
          sx={{ 
            p: { xs: 4, md: 5 },
            borderRadius: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
          }}
        >
          <DatosPersonales 
            formData={formData}
            onChange={handleInputChange}
          />
          
          <SiguienteButton 
            onClick={handleSiguiente}
            disabled={!isFormValid}
          />
        </Paper>
      </div>
    </Container>
  );
}
