'use client'
import { Box, Container, Button } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import Link from 'next/link';
import { 
  ReservationHeader, 
  ReservationInfo, 
  RoomDetails, 
  StayDates, 
  GuestInfo, 
  PaymentSummary 
} from '@/components/Reserva';

export default function ReservationPage() {
  // Datos de ejemplo para la reserva
  const reservationData = {
    title: 'Detalles de la reserva',
    status: 'Confirmada',
    reservationCode: '#HP2023-78945',
    reservationDate: '15 de Octubre, 2023',
    paymentMethod: 'Tarjeta de crédito (Visa ****4242)'
  };

  const roomData = {
    roomType: 'Habitación Deluxe',
    capacity: '2 adultos',
    bedType: '1 cama King size',
    services: 'Desayuno buffet, WiFi, Acceso a piscina',
    image: '/placeholder-room.jpg'
  };

  const stayData = {
    checkInDate: '20 de Noviembre, 2023',
    checkOutDate: '25 de Noviembre, 2023',
    nights: 5,
    checkInTime: '15:00',
    checkOutTime: '12:00'
  };

  const guestData = {
    primaryGuestName: 'María González',
    email: 'maria.gonzalez@example.com',
    phone: '+51 987 654 321',
    specialNotes: 'Celebrando aniversario de bodas'
  };

  const paymentData = {
    items: [
      { description: 'Habitación Deluxe x 5 noches', amount: 900.00 },
      { description: 'Impuestos y cargos', amount: 108.00 },
      { description: 'Cargo por servicio', amount: 45.00 }
    ],
    total: 1053.00,
    paymentMethod: 'Tarjeta de crédito (Visa ****4242)',
    paymentStatus: '$1053.00',
    cancellationPolicy: 'Reembolso completo hasta 7 días antes del check-in'
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Container maxWidth="md" sx={{ py: 4 }}>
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

        {/* Header de la reserva */}
        <ReservationHeader 
          title={reservationData.title}
          status={reservationData.status}
        />

        {/* Información de la reserva */}
        <ReservationInfo 
          reservationCode={reservationData.reservationCode}
          reservationDate={reservationData.reservationDate}
          status={reservationData.status}
          paymentMethod={reservationData.paymentMethod}
        />

        {/* Detalles de la habitación */}
        <RoomDetails 
          roomType={roomData.roomType}
          capacity={roomData.capacity}
          bedType={roomData.bedType}
          services={roomData.services}
          image={roomData.image}
        />

        {/* Fechas de estadía */}
        <StayDates 
          checkInDate={stayData.checkInDate}
          checkOutDate={stayData.checkOutDate}
          nights={stayData.nights}
          checkInTime={stayData.checkInTime}
          checkOutTime={stayData.checkOutTime}
        />

        {/* Información de huéspedes */}
        <GuestInfo 
          primaryGuestName={guestData.primaryGuestName}
          email={guestData.email}
          phone={guestData.phone}
          specialNotes={guestData.specialNotes}
        />

        {/* Resumen de pago */}
        <PaymentSummary 
          items={paymentData.items}
          total={paymentData.total}
          paymentMethod={paymentData.paymentMethod}
          paymentStatus={paymentData.paymentStatus}
          cancellationPolicy={paymentData.cancellationPolicy}
        />
      </Container>
    </Box>
  );
}
