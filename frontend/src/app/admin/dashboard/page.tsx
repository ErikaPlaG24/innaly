import { Box } from '@mui/material';
import { AdminLayout } from '@/components/Admin';
import DashboardHeader from '@/components/Dashboard/DashboardHeader'
import DashboardStats from '@/components/Dashboard/DashboardStats'
import DashboardGrid from '@/components/Dashboard/DashboardGrid'

export default function DashboardPage() {
  const breadcrumbItems = [
    { label: 'Admin/Staff' },
    { label: 'Dashboard' }
  ];

  return (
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
        <DashboardStats />
        <DashboardGrid />
      </Box>
    </AdminLayout>
  );
}
