'use client';

import React from 'react';
import { Container } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import AdminProtectedRoute from '@/components/ProtectedRoute/AdminProtectedRoute';
import GuestsManagement from '@/components/Guests/GuestsManagement';

function GuestsPage() {
  return (
    <AdminProtectedRoute>
      <AdminLayout 
        title=""
        breadcrumbItems={[{ label: 'Admin' }, { label: 'Huéspedes' }]}
      >
        <Container maxWidth="xl" sx={{ py: 3 }}>
          <GuestsManagement />
        </Container>
      </AdminLayout>
    </AdminProtectedRoute>
  );
}

export default GuestsPage;
