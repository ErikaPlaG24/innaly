'use client'
import { Typography, Box, Paper } from '@mui/material';

interface ResumenReservaProps {
  datosReserva: {
    tipoHabitacion: string;
    fechaLlegada: string;
    fechaSalida: string;
    codigoReserva: string;
  };
}

export default function ResumenReserva({ datosReserva }: ResumenReservaProps) {
  return (
    <Box 
      sx={{ 
        backgroundColor: 'rgba(66, 165, 245, 0.15)',
        borderRadius: '16px',
        padding: { xs: 2, md: 3 },
        border: '2px solid rgba(66, 165, 245, 0.3)',
        maxWidth: '400px',
        margin: '0 auto',
        boxShadow: '0 4px 20px rgba(66, 165, 245, 0.1)'
      }}
    >
      {/* Resumen de la reserva */}
      <Paper
        elevation={0}
        sx={{
          backgroundColor: 'white',
          border: '2px solid #333',
          borderRadius: '8px',
          padding: 3,
          marginBottom: 3,
          textAlign: 'center'
        }}
      >
        <Typography 
          variant="h6"
          sx={{ 
            fontWeight: 700,
            color: '#333',
            fontSize: '16px',
            marginBottom: 2,
            textAlign: 'center'
          }}
        >
          Resumen de la reserva
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, alignItems: 'center' }}>
          <Typography 
            sx={{ 
              color: '#666',
              fontSize: '14px',
              lineHeight: 1.5,
              textAlign: 'center'
            }}
          >
            <strong>Tipo de habitación:</strong>
            <br />
            {datosReserva.tipoHabitacion}
          </Typography>
          
          <Typography 
            sx={{ 
              color: '#666',
              fontSize: '14px',
              lineHeight: 1.5,
              textAlign: 'center'
            }}
          >
            <strong>Fecha de llegada:</strong>
            <br />
            {datosReserva.fechaLlegada}
          </Typography>
          
          <Typography 
            sx={{ 
              color: '#666',
              fontSize: '14px',
              lineHeight: 1.5,
              textAlign: 'center'
            }}
          >
            <strong>Fecha de salida:</strong>
            <br />
            {datosReserva.fechaSalida}
          </Typography>
        </Box>
      </Paper>

      {/* Código de reserva */}
      <Box sx={{ textAlign: 'center' }}>
        <Typography 
          variant="h6"
          sx={{ 
            fontWeight: 700,
            color: '#333',
            fontSize: '16px',
            marginBottom: 1.5
          }}
        >
          Código de reserva
        </Typography>
        
        <Typography 
          sx={{ 
            fontWeight: 700,
            color: '#333',
            fontSize: '20px',
            letterSpacing: '2px',
            fontFamily: 'monospace'
          }}
        >
          {datosReserva.codigoReserva}
        </Typography>
      </Box>
    </Box>
  );
}
