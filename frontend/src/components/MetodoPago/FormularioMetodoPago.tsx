'use client'
import React, { useState } from 'react';
import { Paper, Typography, Container } from '@mui/material';
import { useRouter } from 'next/navigation';
import MetodoPago from '@/components/MetodoPago/MetodoPago';
import SiguienteButton from '@/components/MetodoPago/SiguienteButton';

interface FormData {
  numeroTarjeta: string;
  fechaCaducidad: string;
  cvv: string;
}

export default function FormularioMetodoPago() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    numeroTarjeta: '',
    fechaCaducidad: '',
    cvv: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSiguiente = () => {
    // Validar que todos los campos estén completos
    if (!isFormValid) {
      alert('Por favor completa todos los campos del método de pago');
      return;
    }

    // Validaciones adicionales
    const numeroLimpio = formData.numeroTarjeta.replace(/\s/g, '');
    if (numeroLimpio.length !== 16) {
      alert('El número de tarjeta debe tener 16 dígitos');
      return;
    }

    if (formData.fechaCaducidad.length !== 5) {
      alert('La fecha de caducidad debe tener el formato MM/YY');
      return;
    }

    if (formData.cvv.length !== 3) {
      alert('El CVV debe tener 3 dígitos');
      return;
    }

    // Validar que la fecha no esté vencida
    const [mes, año] = formData.fechaCaducidad.split('/');
    const fechaActual = new Date();
    const añoActual = fechaActual.getFullYear() % 100; // Últimos 2 dígitos del año
    const mesActual = fechaActual.getMonth() + 1;

    if (parseInt(año) < añoActual || (parseInt(año) === añoActual && parseInt(mes) < mesActual)) {
      alert('La tarjeta está vencida');
      return;
    }

    // Guardar datos del método de pago (sin datos sensibles)
    const metodoPago = {
      numeroTarjeta: `****-****-****-${numeroLimpio.slice(-4)}`,
      fechaCaducidad: formData.fechaCaducidad,
      tipoTarjeta: 'Visa' // Podrías detectar esto basado en el número
    };
    localStorage.setItem('metodoPago', JSON.stringify(metodoPago));

    // Navegar a la confirmación
    router.push('/customer/confirmacionReserva');
  };

  const isFormValid = () => {
    const numeroLimpio = formData.numeroTarjeta.replace(/\s/g, '');
    return numeroLimpio.length === 16 && 
           formData.fechaCaducidad.length === 5 && 
           formData.cvv.length === 3;
  };

  return (
    <Container maxWidth="sm" className="py-12">
      <div className="min-h-[70vh] flex flex-col justify-center">
        <Typography 
          variant="h3" 
          component="h1" 
          sx={{ 
            textAlign: 'center',
            marginBottom: 4,
            fontSize: { xs: '24px', md: '28px' },
            color: 'white',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}
        >
          Método de pago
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
          <MetodoPago 
            formData={formData}
            onChange={handleInputChange}
          />
          
          <SiguienteButton 
            onClick={handleSiguiente}
            disabled={!isFormValid()}
          />
        </Paper>
      </div>
    </Container>
  );
}
