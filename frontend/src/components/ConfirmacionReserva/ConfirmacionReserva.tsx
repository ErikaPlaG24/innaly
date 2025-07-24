'use client'
import React, { useState, useEffect } from 'react';
import { Paper, Typography, Container } from '@mui/material';
import { useRouter } from 'next/navigation';
import ResumenReserva from '@/components/ConfirmacionReserva/ResumenReserva';
import BotonesAccion from '@/components/ConfirmacionReserva/BotonesAccion';

interface DatosReserva {
  tipoHabitacion: string;
  fechaLlegada: string;
  fechaSalida: string;
  codigoReserva: string;
}

export default function ConfirmacionReserva() {
  const router = useRouter();
  const [datosReserva, setDatosReserva] = useState<DatosReserva>({
    tipoHabitacion: '',
    fechaLlegada: '',
    fechaSalida: '',
    codigoReserva: ''
  });

  useEffect(() => {
    // Generar código de reserva único
    const generarCodigoReserva = () => {
      const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let codigo = '';
      for (let i = 0; i < 7; i++) {
        codigo += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
      }
      return codigo;
    };

    // Obtener datos de localStorage o usar datos de ejemplo
    const datosPersonales = localStorage.getItem('datosPersonales');
    const seleccionHabitacion = localStorage.getItem('seleccionHabitacion');
    
    if (seleccionHabitacion) {
      const datos = JSON.parse(seleccionHabitacion);
      setDatosReserva({
        tipoHabitacion: datos.tipoHabitacion || 'Habitación Estándar',
        fechaLlegada: datos.fechaLlegada || '25/06/2025',
        fechaSalida: datos.fechaSalida || '26/06/2025',
        codigoReserva: generarCodigoReserva()
      });
    } else {
      // Datos de ejemplo si no hay información previa
      setDatosReserva({
        tipoHabitacion: 'Habitación Estándar',
        fechaLlegada: '25/06/2025',
        fechaSalida: '26/06/2025',
        codigoReserva: generarCodigoReserva()
      });
    }
  }, []);

  const handleImprimir = () => {
    // Función para imprimir la confirmación
    const contenidoImpresion = `
      CONFIRMACIÓN DE RESERVA - INNALY HOTEL
      =====================================
      
      Resumen de la reserva:
      Tipo de habitación: ${datosReserva.tipoHabitacion}
      Fecha de llegada: ${datosReserva.fechaLlegada}
      Fecha de salida: ${datosReserva.fechaSalida}
      
      Código de reserva: ${datosReserva.codigoReserva}
      
      ¡Gracias por elegir Innaly Hotel!
    `;
    
    const ventanaImpresion = window.open('', '_blank');
    if (ventanaImpresion) {
      ventanaImpresion.document.write(`
        <html>
          <head>
            <title>Confirmación de Reserva - Innaly Hotel</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h1 { color: #1976d2; }
              .codigo { font-size: 24px; font-weight: bold; letter-spacing: 2px; }
            </style>
          </head>
          <body>
            <h1>Confirmación de Reserva - Innaly Hotel</h1>
            <h2>Resumen de la reserva</h2>
            <p><strong>Tipo de habitación:</strong> ${datosReserva.tipoHabitacion}</p>
            <p><strong>Fecha de llegada:</strong> ${datosReserva.fechaLlegada}</p>
            <p><strong>Fecha de salida:</strong> ${datosReserva.fechaSalida}</p>
            <h2>Código de reserva</h2>
            <p class="codigo">${datosReserva.codigoReserva}</p>
            <br>
            <p>¡Gracias por elegir Innaly Hotel!</p>
          </body>
        </html>
      `);
      ventanaImpresion.document.close();
      ventanaImpresion.print();
    }
  };

  const handleGuardar = () => {
    // Función para guardar/descargar la confirmación
    const contenido = `CONFIRMACIÓN DE RESERVA - INNALY HOTEL\n\nResumen de la reserva:\nTipo de habitación: ${datosReserva.tipoHabitacion}\nFecha de llegada: ${datosReserva.fechaLlegada}\nFecha de salida: ${datosReserva.fechaSalida}\n\nCódigo de reserva: ${datosReserva.codigoReserva}\n\n¡Gracias por elegir Innaly Hotel!`;
    
    const elemento = document.createElement('a');
    const archivo = new Blob([contenido], { type: 'text/plain' });
    elemento.href = URL.createObjectURL(archivo);
    elemento.download = `reserva_${datosReserva.codigoReserva}.txt`;
    document.body.appendChild(elemento);
    elemento.click();
    document.body.removeChild(elemento);

    // Mostrar mensaje de confirmación
    alert('Confirmación de reserva guardada exitosamente');
    
    // Limpiar localStorage y redirigir al home después de un momento
    setTimeout(() => {
      localStorage.removeItem('datosPersonales');
      localStorage.removeItem('seleccionHabitacion');
      router.push('/');
    }, 2000);
  };

  return (
    <Container maxWidth="sm" className="py-1">
      <div className="min-h-[20vh] flex flex-col justify-start items-center pt-4">
        <Typography 
          variant="h3" 
          component="h1" 
          sx={{ 
            textAlign: 'center',
            marginBottom: 1,
            fontSize: { xs: '22px', md: '26px' },
            color: 'white',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}
        >
          Confirmación de reserva
        </Typography>
        
        <Paper 
          elevation={12}
          sx={{ 
            p: { xs: 3, md: 4 },
            borderRadius: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            maxWidth: '450px',
            width: '100%'
          }}
        >
          <ResumenReserva datosReserva={datosReserva} />
          
          <BotonesAccion 
            onImprimir={handleImprimir}
            onGuardar={handleGuardar}
          />
        </Paper>
      </div>
    </Container>
  );
}
