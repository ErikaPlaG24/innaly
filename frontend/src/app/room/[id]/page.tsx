'use client'
import { Box, Container, Button } from '@mui/material';
import { ArrowBack, Wifi, AcUnit, Tv, LocalDining, BeachAccess } from '@mui/icons-material';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { RoomHeader, RoomDetailsCard, CurrentReservation, PreviousReservations } from '@/components/Room';

export default function RoomDetailPage() {
  const params = useParams();
  const roomId = params.id as string;

  // En una aplicación real, estos datos vendrían de una API usando el roomId
  const room = {
    name: `Habitación ${roomId}`,
    status: 'Disponible',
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
    guestName: 'Juan Pérez Martínez',
    checkIn: '20 Nov, 2024',
    checkOut: '22 Nov, 2024',
    nights: 2,
    total: 320.00,
    status: 'Completada'
  };

  // Datos de ejemplo para las reservas anteriores
  const previousReservations = [
    {
      id: '1',
      guestName: 'Ana Rodríguez',
      checkIn: '15 Nov, 2024',
      checkOut: '17 Nov, 2024',
      total: 280.00,
      status: 'Completada'
    },
    {
      id: '2',
      guestName: 'Pedro González',
      checkIn: '10 Nov, 2024',
      checkOut: '12 Nov, 2024',
      total: 350.00,
      status: 'Completada'
    },
    {
      id: '3',
      guestName: 'Sofia Martín',
      checkIn: '05 Nov, 2024',
      checkOut: '08 Nov, 2024',
      total: 420.00,
      status: 'Cancelada'
    }
  ];

  // Handler para el botón de editar habitación
  const handleEditRoom = () => {
    console.log(`Editar habitación ${roomId}`);
    // Aquí iría la lógica para editar la habitación específica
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
          floor={parseInt(roomId) || 3}
          capacity="2 huéspedes"
          size={room.area}
          bedType={room.bed}
          pricePerNight={180.00}
          description={`Nuestra habitación ${roomId} es una Deluxe Suite que ofrece un espacio amplio y elegante con vista parcial al mar. Incluye una cómoda cama King Size, área de estar, escritorio y baño moderno con amenities de lujo. Perfecta para parejas o viajeros de negocios que buscan comodidad y estilo.`}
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
