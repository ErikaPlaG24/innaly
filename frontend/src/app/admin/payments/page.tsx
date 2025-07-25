'use client';

import React from 'react';
import { Container } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import PaymentsHeader from '@/components/Payments/PaymentsHeader';
import PaymentsTable from '@/components/Payments/PaymentsTable';

export default function PaymentsPage() {
  const payments = [
    { estado: 'Pendiente' as const, monto: 2500, metodo: 'Tarjeta de crédito', reserva: 'TR-872350' },
    { estado: 'Completado' as const, monto: 1777, metodo: 'PayPal', reserva: 'TR-102034' },
    { estado: 'Reembolsado' as const, monto: 580, metodo: 'PayPal', reserva: 'TR-872350' },
  ];

  return (
    <AdminLayout 
      title="Lista de pagos"
      breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Pagos' }]}
    >
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <PaymentsHeader />
        <PaymentsTable payments={payments} />
      </Container>
    </AdminLayout>
  );
}
