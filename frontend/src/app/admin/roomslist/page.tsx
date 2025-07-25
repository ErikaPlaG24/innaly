'use client';

import React from 'react';
import { Container } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import RoomsListHeader from '@/components/RoomsList/RoomsListHeader';
import RoomsTable from '@/components/RoomsList/RoomsTable';

export default function RoomsListPage() {
  const rooms = [
    { numero: 580, tipo: 'Individual', estado: 'Available' as const },
    { numero: 777, tipo: 'Doble', estado: 'Maintenance' as const },
    { numero: 610, tipo: 'Suite', estado: 'Cleaning' as const },
  ];

  return (
    <AdminLayout 
      title="Lista de Habitaciones"
      breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Habitaciones' }]}
    >
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <RoomsListHeader />
        <RoomsTable rooms={rooms} />
      </Container>
    </AdminLayout>
  );
}
