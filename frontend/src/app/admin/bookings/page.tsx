'use client';

import React, { useState } from 'react';
import { Container } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import BookingsHeader from '@/components/Bookings/BookingsHeader';
import BookingsFilters from '@/components/Bookings/BookingsFilters';
import BookingsTable from '@/components/Bookings/BookingsTable';

export default function BookingsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Todos');

  const bookings = [
    { id: 558, huesped: 'Juan Pérez', fecha: '25/06/2025', estado: 'Pendiente' as const },
    { id: 580, huesped: 'María López', fecha: '25/06/2025', estado: 'Confirmada' as const },
    { id: 777, huesped: 'Laura Torres', fecha: '25/06/2025', estado: 'Cancelada' as const },
  ];

  const filteredBookings = bookings.filter(booking =>
    (filter === 'Todos' || booking.estado === filter) &&
    (booking.huesped.toLowerCase().includes(search.toLowerCase()) || 
     booking.id.toString().includes(search))
  );

  return (
    <AdminLayout 
      title="Lista de reservas"
      breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Reservas' }]}
    >
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <BookingsHeader />
        
        <BookingsFilters
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
        />
        
        <BookingsTable bookings={filteredBookings} />
      </Container>
    </AdminLayout>
  );
}
