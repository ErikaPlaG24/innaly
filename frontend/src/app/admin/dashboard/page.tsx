'use client';

import { Box } from '@mui/material';
import { AdminLayout } from '@/components/Admin';
import AdminProtectedRoute from '@/components/ProtectedRoute/AdminProtectedRoute';
import DashboardHeader from '@/components/Dashboard/DashboardHeader'
import DashboardStats from '@/components/Dashboard/DashboardStats'
import DashboardGrid from '@/components/Dashboard/DashboardGrid'
import { useGetAllBookingsQuery, useGetAllRoomsQuery, useGetAllPaymentsQuery } from '@/store/store';

export default function DashboardPage() {
  const breadcrumbItems = [
    { label: 'Admin/Staff' },
    { label: 'Dashboard' }
  ];

  // Obtener datos dinámicos
  const { data: bookingsData } = useGetAllBookingsQuery();
  const { data: roomsData } = useGetAllRoomsQuery();
  const { data: paymentsData } = useGetAllPaymentsQuery();

  // Procesar datos para el dashboard
  const bookingsArray = bookingsData?.bookings || [];
  const roomsArray = roomsData?.rooms || [];
  const paymentsArray = paymentsData || [];

  // Calcular estadísticas
  const totalBookings = bookingsArray.length;
  const totalRooms = roomsArray.length;
  const occupiedRooms = roomsArray.filter((room: any) => room.status === 'occupied').length;
  const availableRooms = roomsArray.filter((room: any) => room.status === 'available').length;
  const pendingBookings = bookingsArray.filter((booking: any) => booking.status === 'pending').length;
  const confirmedBookings = bookingsArray.filter((booking: any) => booking.status === 'confirmed').length;

  const dashboardData = {
    totalBookings,
    totalRooms,
    occupiedRooms,
    availableRooms,
    pendingBookings,
    confirmedBookings,
    totalPayments: paymentsArray.length
  };

  return (
    <AdminProtectedRoute>
      <AdminLayout 
        breadcrumbItems={breadcrumbItems}
        showHeader={false}
      >
        <DashboardHeader />
        <Box sx={{ 
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 4
      }}>
        <DashboardStats dashboardData={dashboardData} />
        <DashboardGrid />
      </Box>
    </AdminLayout>
  </AdminProtectedRoute>
  );
}
