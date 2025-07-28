'use client';

import React, { useState } from 'react';
import { Container, Box } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import AdminProtectedRoute from '@/components/ProtectedRoute/AdminProtectedRoute';
import StaffRolesHeader from '@/components/StaffRoles/StaffRolesHeader';
import StaffTable from '@/components/StaffRoles/StaffTable';
import RolesTable from '@/components/StaffRoles/RolesTable';
import { useGetAllUsersQuery } from '@/store/store';

function StaffPage() {
  const [activeTab, setActiveTab] = useState(0);
  const { data: usersData, isLoading, error, refetch } = useGetAllUsersQuery();
  // Si usersData es un array directamente, lo usamos tal como está
  // Si es un objeto con propiedad users, accedemos a esa propiedad
  const users = Array.isArray(usersData) ? usersData : (usersData as any)?.users || [];

  return (
    <AdminProtectedRoute>
      <AdminLayout 
        title=""
        breadcrumbItems={[{ label: 'Admin' }, { label: 'Personal y Roles' }]}
      >
        <Container maxWidth="xl" sx={{ py: 3 }}>
          <StaffRolesHeader activeTab={activeTab} setActiveTab={setActiveTab} />
          
          <Box sx={{ mt: 3 }}>
            {activeTab === 0 ? (
              <StaffTable 
                employees={users} 
                isLoading={isLoading} 
                error={error} 
                onDataChange={refetch}
              />
            ) : (
              <RolesTable />
            )}
          </Box>
        </Container>
      </AdminLayout>
    </AdminProtectedRoute>
  );
}

export default StaffPage;
