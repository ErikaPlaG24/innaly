'use client';

import React, { useState } from 'react';
import { Container, Box } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import StaffRolesHeader from '@/components/StaffRoles/StaffRolesHeader';
import StaffTable from '@/components/StaffRoles/StaffTable';
import RolesTable from '@/components/StaffRoles/RolesTable';

type PermKey = 'ver' | 'crear' | 'editar' | 'eliminar';

export default function StaffPage() {
  const [activeTab, setActiveTab] = useState(0);

  const employees = [
    { id: 'EMP001', nombre: 'Juan Pérez', puesto: 'Recepcionista', contacto: '+51 987 654 322' },
    { id: 'EMP002', nombre: 'María Gómez', puesto: 'Recepcionista', contacto: '+51 987 654 322' },
    { id: 'EMP003', nombre: 'Carlos Sánchez', puesto: 'Gerente', contacto: '+51 987 654 322' },
    { id: 'EMP004', nombre: 'Laura Ramírez', puesto: 'Admin', contacto: '+51 987 654 322' },
  ];

  const roles: { nombre: string; permisos: Record<PermKey, boolean> }[] = [
    {
      nombre: 'Admin',
      permisos: { ver: true, crear: true, editar: true, eliminar: true },
    },
    {
      nombre: 'Recepcionista',
      permisos: { ver: true, crear: true, editar: true, eliminar: false },
    },
    {
      nombre: 'Gerente',
      permisos: { ver: true, crear: true, editar: true, eliminar: true },
    },
  ];

  return (
    <AdminLayout 
      title="Gestión de Personal y Roles"
      breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Personal y Roles' }]}
    >
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <StaffRolesHeader activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <Box sx={{ mt: 3 }}>
          {activeTab === 0 ? (
            <StaffTable employees={employees} />
          ) : (
            <RolesTable roles={roles} />
          )}
        </Box>
      </Container>
    </AdminLayout>
  );
}
