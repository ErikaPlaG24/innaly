'use client'
import React, { useState } from 'react';
import { Paper, Typography, Container } from '@mui/material';
import SeleccionHabitacionFechas from '@/components/SeleccionHabitacion/SeleccionHabitacionFechas';
import SiguienteButton from '@/components/SeleccionHabitacion/SiguienteButton';

interface FormData {
  tipoHabitacion: string;
  fechaLlegada: string;
  fechaSalida: string;
}

export default function FormularioSeleccionHabitacion() {
  const [formData, setFormData] = useState<FormData>({
    tipoHabitacion: '',
    fechaLlegada: '',
    fechaSalida: ''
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
      alert('Por favor completa todos los campos');
      return;
    }
    
    // Validar que la fecha de salida sea posterior a la de llegada
    if (formData.fechaLlegada && formData.fechaSalida) {
      const fechaLlegada = new Date(formData.fechaLlegada);
      const fechaSalida = new Date(formData.fechaSalida);
      
      if (fechaSalida <= fechaLlegada) {
        alert('La fecha de salida debe ser posterior a la fecha de llegada');
        return;
      }
    }

    // Mostrar datos seleccionados
    console.log('Datos de selección:', formData);
    alert(`Selección completada:\n\n` + 
          `Tipo de habitación: ${formData.tipoHabitacion}\n` +
          `Fecha de llegada: ${formData.fechaLlegada}\n` +
          `Fecha de salida: ${formData.fechaSalida}`);
  };

  const isFormValid = formData.tipoHabitacion && formData.fechaLlegada && formData.fechaSalida;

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
          Selección de habitación y fechas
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
          <SeleccionHabitacionFechas 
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
