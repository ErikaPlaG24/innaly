'use client';

import React from 'react';
import { Container } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import AdminProtectedRoute from '@/components/ProtectedRoute/AdminProtectedRoute';
import PaymentsHeader from '@/components/Payments/PaymentsHeader';
import PaymentsTable from '@/components/Payments/PaymentsTable';
import { useGetAllPaymentsQuery } from '@/store/store';

function PaymentsPage() {
  const { data: paymentsData, isLoading, error } = useGetAllPaymentsQuery();
  const payments = Array.isArray(paymentsData) ? paymentsData : ((paymentsData as any)?.payments || []);

  return (
    <AdminProtectedRoute>
      <AdminLayout 
        title=""
        breadcrumbItems={[{ label: 'Admin' }, { label: 'Pagos' }]}
      >
        <Container maxWidth="xl" sx={{ py: 3 }}>
          <PaymentsHeader />
          <PaymentsTable payments={payments} isLoading={isLoading} error={error} />
        </Container>
      </AdminLayout>
    </AdminProtectedRoute>
  );
}

export default PaymentsPage;
