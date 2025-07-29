'use client';

import React, { useState } from 'react';
import { Container, Button, Box } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import AdminLayout from '@/components/Admin/AdminLayout';
import AdminProtectedRoute from '@/components/ProtectedRoute/AdminProtectedRoute';
import BookingsHeader from '@/components/Bookings/BookingsHeader';
import BookingsFilters from '@/components/Bookings/BookingsFilters';
import BookingsTable from '@/components/Bookings/BookingsTable';
import BookingFormModal from '@/components/Bookings/BookingFormModal';
import { useGetAllBookingsQuery, useGetAllGuestsQuery } from '@/store/store';

export default function BookingsPage() {
  // Estados locales para filtros
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Todos');
  
  // Estado para el modal de crear reserva
  const [createModalOpen, setCreateModalOpen] = useState(false);

  // Query para obtener todas las reservas
  const {
    data: bookingsData,
    error,
    isLoading,
  } = useGetAllBookingsQuery();

  // Query para obtener todos los huéspedes
  const {
    data: guestsData,
  } = useGetAllGuestsQuery();

  // Debug: verificar estructura de datos
  console.log('Bookings Data:', bookingsData);
  console.log('Bookings Data type:', typeof bookingsData);
  console.log('Is Array:', Array.isArray(bookingsData));

  // Extraer el array de bookings del objeto respuesta
  const bookingsArray = bookingsData?.bookings || [];
  const guestsArray = guestsData?.guests || [];
  console.log('Bookings Array:', bookingsArray);
  console.log('Guests Array:', guestsArray);

  // Crear un mapa de huéspedes para búsqueda rápida
  const guestsMap = guestsArray.reduce((acc: any, guest: any) => {
    acc[guest.guest_id] = guest;
    return acc;
  }, {});

  // Filtrar reservas basado en los filtros actuales
  const filteredBookings = Array.isArray(bookingsArray) ? bookingsArray.filter((booking: any) => {
    // Traducir status de inglés a español para el filtro
    const statusMap: any = {
      'confirmed': 'confirmada',
      'pending': 'pendiente',
      'cancelled': 'cancelada',
      'completed': 'completada',
      'no_show': 'no se presentó'
    };
    
    const spanishStatus = statusMap[booking.status] || booking.status;
    const matchesStatus = filter === 'Todos' || spanishStatus === filter.toLowerCase();
    
    const searchTerm = search.toLowerCase();
    const guest = guestsMap[booking.guest_id];
    const guestName = guest ? `${guest.first_name} ${guest.last_name}`.toLowerCase() : '';
    
    const matchesSearch = 
      guestName.includes(searchTerm) ||
      booking.booking_id.toLowerCase().includes(searchTerm) ||
      booking.guest_id.toLowerCase().includes(searchTerm);
    
    return matchesStatus && matchesSearch;
  }) : [];

  if (isLoading) {
    return (
      <AdminProtectedRoute>
        <AdminLayout 
          title=""
          breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Reservas' }]}
        >
          <Container maxWidth="xl" sx={{ py: 3 }}>
            <div>Cargando reservas...</div>
          </Container>
        </AdminLayout>
      </AdminProtectedRoute>
    );
  }

  if (error) {
    return (
      <AdminProtectedRoute>
        <AdminLayout 
          title=""
          breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Reservas' }]}
        >
          <Container maxWidth="xl" sx={{ py: 3 }}>
            <div>Error al cargar las reservas</div>
          </Container>
        </AdminLayout>
      </AdminProtectedRoute>
    );
  }

  return (
    <AdminProtectedRoute>
      <AdminLayout 
        title=""
        breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Reservas' }]}
      >
        <Container maxWidth="xl" sx={{ py: 3 }}>
          <BookingsHeader onCreateClick={() => setCreateModalOpen(true)} />
          
          <BookingsFilters
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
          />
          
          <BookingsTable 
            bookings={filteredBookings} 
            guestsMap={guestsMap}
          />
          
          {/* Modal para crear reserva */}
          <BookingFormModal
            open={createModalOpen}
            onClose={() => setCreateModalOpen(false)}
            mode="create"
          />
        </Container>
      </AdminLayout>
    </AdminProtectedRoute>
  );
}
