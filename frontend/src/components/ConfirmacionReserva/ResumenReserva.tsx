'use client'
import { Typography, Box, Paper } from '@mui/material';

interface ResumenReservaProps {
  datosReserva: {
    tipoHabitacion: string;
    fechaLlegada: string;
    fechaSalida: string;
    codigoReserva: string;
    roomNumber?: string;
    noches?: number;
    adults?: number;
    children?: number;
    costoTotal?: number;
    specialRequests?: string;
    datosPersonales?: any;
    metodoPago?: any;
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
            {datosReserva.roomNumber && ` - Habitación ${datosReserva.roomNumber}`}
          </Typography>
          

          {/* Fecha de llegada */}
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
            {(() => {
              const fecha = new Date(datosReserva.fechaLlegada);
              return isNaN(fecha.getTime())
                ? 'No disponible'
                : fecha.toLocaleDateString('es-ES', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  });
            })()}
          </Typography>

          {/* Fecha de salida */}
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
            {(() => {
              const fecha = new Date(datosReserva.fechaSalida);
              return isNaN(fecha.getTime())
                ? 'No disponible'
                : fecha.toLocaleDateString('es-ES', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  });
            })()}
          </Typography>

          {datosReserva.noches && (
            <Typography 
              sx={{ 
                color: '#666',
                fontSize: '14px',
                lineHeight: 1.5,
                textAlign: 'center'
              }}
            >
              <strong>Duración:</strong>
              <br />
              {datosReserva.noches} {datosReserva.noches === 1 ? 'noche' : 'noches'}
            </Typography>
          )}

          <Typography 
            sx={{ 
              color: '#666',
              fontSize: '14px',
              lineHeight: 1.5,
              textAlign: 'center'
            }}
          >
            <strong>Huéspedes:</strong>
            <br />
            {datosReserva.adults || 1} {(datosReserva.adults || 1) === 1 ? 'adulto' : 'adultos'}
            {datosReserva.children && datosReserva.children > 0 && 
              `, ${datosReserva.children} ${datosReserva.children === 1 ? 'niño' : 'niños'}`
            }
          </Typography>

          {datosReserva.costoTotal && (
            <Typography 
              sx={{ 
                color: '#1976d2',
                fontSize: '16px',
                fontWeight: 'bold',
                lineHeight: 1.5,
                textAlign: 'center',
                mt: 1
              }}
            >
              <strong>Total pagado:</strong>
              <br />
              ${datosReserva.costoTotal.toFixed(2)}
            </Typography>
          )}

          {datosReserva.datosPersonales && (
            <Typography 
              sx={{ 
                color: '#666',
                fontSize: '14px',
                lineHeight: 1.5,
                textAlign: 'center',
                mt: 1
              }}
            >
              <strong>Huésped principal:</strong>
              <br />
              {datosReserva.datosPersonales.first_name} {datosReserva.datosPersonales.last_name}
              <br />
              {datosReserva.datosPersonales.email}
              {datosReserva.datosPersonales.phone && 
                <><br />{datosReserva.datosPersonales.phone}</>
              }
            </Typography>
          )}

          {datosReserva.metodoPago && (
            <Typography 
              sx={{ 
                color: '#666',
                fontSize: '14px',
                lineHeight: 1.5,
                textAlign: 'center',
                mt: 1
              }}
            >
              <strong>Método de pago:</strong>
              <br />
              Tarjeta terminada en {datosReserva.metodoPago.numeroTarjeta?.slice(-4) || '0000'}
            </Typography>
          )}

          {datosReserva.specialRequests && (
            <Typography 
              sx={{ 
                color: '#666',
                fontSize: '14px',
                lineHeight: 1.5,
                textAlign: 'center',
                mt: 1,
                backgroundColor: '#f5f5f5',
                padding: 1,
                borderRadius: 1
              }}
            >
              <strong>Solicitudes especiales:</strong>
              <br />
              {datosReserva.specialRequests}
            </Typography>
          )}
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
