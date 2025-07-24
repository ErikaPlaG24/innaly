'use client'
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Button } from '@mui/material';

interface PreviousReservation {
  id: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  total: number;
  status: string;
}

interface PreviousReservationsProps {
  reservations: PreviousReservation[];
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'completada':
      return 'success';
    case 'cancelada':
      return 'warning';
    case 'activa':
      return 'primary';
    default:
      return 'default';
  }
};

export default function PreviousReservations({ reservations }: PreviousReservationsProps) {
  return (
    <Box>
      <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', color: '#333', mb: 3 }}>
        Reservas anteriores
      </Typography>
      <TableContainer 
        component={Paper} 
        elevation={0}
        sx={{
          borderRadius: '16px',
          border: '1px solid #e0e0e0'
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                Huésped principal
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                Check-in
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                Check-out
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                Total reserva
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                Estado
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', backgroundColor: '#f8f9fa' }}>
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reservations.map((reservation) => (
              <TableRow 
                key={reservation.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {reservation.guestName}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {reservation.checkIn}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {reservation.checkOut}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    ${reservation.total.toFixed(2)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={reservation.status}
                    color={getStatusColor(reservation.status) as any}
                    size="small"
                    sx={{ borderRadius: '6px' }}
                  />
                </TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{
                      borderRadius: '8px',
                      borderColor: '#e0e0e0',
                      color: '#666',
                      '&:hover': {
                        borderColor: '#1976d2',
                        backgroundColor: '#f5f5f5'
                      }
                    }}
                  >
                    Ver detalles
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
