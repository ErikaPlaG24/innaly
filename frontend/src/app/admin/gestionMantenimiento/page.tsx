'use client';

import React from 'react';
import { Container } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import MantenimientoContent from '@/components/GestionMantenimiento/MantenimientoContent';

export default function GestionMantenimientoPage() {
  return (
    <AdminLayout 
      title="Gestión de Mantenimiento"
      breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Mantenimiento' }]}
    >
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <MantenimientoContent />
      </Container>
    </AdminLayout>
  );
}
