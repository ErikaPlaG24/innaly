'use client'
import { Box, Container, Button } from '@mui/material';
import { ArrowBack, Wifi, AcUnit, Tv, LocalDining, BeachAccess } from '@mui/icons-material';
import Link from 'next/link';
import { RoomHeader, RoomDetailsCard, CurrentReservation, PreviousReservations } from '@/components/Room';

export default function RoomPage() {
  // Datos de ejemplo para la habitación
  const room = {
    name: 'Habitación 301',
    status: 'Ocupada',
    type: 'Deluxe Suite',
    guests: 2,
    area: '35 m²',
    bed: 'King Size',
    bathroom: 'Privado',
    floor: '3ro',
    image: '/placeholder-room.jpg',
    amenities: ['WiFi gratuito', 'Aire acondicionado', 'TV HD', 'Minibar', 'Vista al mar']
  };

  // Datos de ejemplo para la reserva actual
  const currentReservation = {
    guestName: 'Ana García Rodríguez',
    checkIn: '15 Nov, 2024',
    checkOut: '18 Nov, 2024',
    nights: 3,
    total: 450.00,
    status: 'Pagado'
  };

  // Datos de ejemplo para las reservas anteriores
  const previousReservations = [
    {
      id: '1',
      guestName: 'Carlos Mendoza',
      checkIn: '10 Nov, 2024',
      checkOut: '12 Nov, 2024',
      total: 300.00,
      status: 'Completada'
    },
    {
      id: '2',
      guestName: 'María López',
      checkIn: '05 Nov, 2024',
      checkOut: '08 Nov, 2024',
      total: 525.00,
      status: 'Completada'
    },
    {
      id: '3',
      guestName: 'Roberto Silva',
      checkIn: '01 Nov, 2024',
      checkOut: '03 Nov, 2024',
      total: 350.00,
      status: 'Cancelada'
    }
  ];

  // Handler para el botón de editar habitación
  const handleEditRoom = () => {
    console.log('Editar habitación:', room.name);
    // Aquí iría la lógica para editar la habitación
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Botón de regreso */}
        <Box sx={{ mb: 4 }}>
          <Button
            component={Link}
            href="/dashboard"
            startIcon={<ArrowBack />}
            sx={{
              color: '#666',
              '&:hover': { backgroundColor: '#f5f5f5' }
            }}
          >
            Volver
          </Button>
        </Box>

        {/* Header de la habitación con botón de editar */}
        <RoomHeader roomName={room.name} onEdit={handleEditRoom} />

        {/* Tarjeta con detalles de la habitación */}
        <RoomDetailsCard
          type={room.type}
          floor={3}
          capacity="2 huéspedes"
          size={room.area}
          bedType={room.bed}
          pricePerNight={180.00}
          description="Nuestra habitación Deluxe Suite ofrece un espacio amplio y elegante con vista parcial al mar. Incluye una cómoda cama King Size, área de estar, escritorio y baño moderno con amenities de lujo. Perfecta para parejas o viajeros de negocios que buscan comodidad y estilo."
          amenities={[
            { icon: <Wifi />, name: 'WiFi gratuito' },
            { icon: <AcUnit />, name: 'Aire acondicionado' },
            { icon: <Tv />, name: 'TV HD' },
            { icon: <LocalDining />, name: 'Minibar' },
            { icon: <BeachAccess />, name: 'Vista al mar' }
          ]}
        />

        {/* Información de la reserva actual */}
        <CurrentReservation
          guestName={currentReservation.guestName}
          checkIn={currentReservation.checkIn}
          checkOut={currentReservation.checkOut}
          nights={currentReservation.nights}
          total={currentReservation.total}
          status={currentReservation.status}
        />

        {/* Tabla de reservas anteriores */}
        <PreviousReservations reservations={previousReservations} />
      </Container>
    </Box>
  );
}
