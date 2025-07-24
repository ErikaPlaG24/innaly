import { Box } from '@mui/material';
import DashboardLayout from '@/components/Dashboard/DashboardLayout'
import DashboardHeader from '@/components/Dashboard/DashboardHeader'
import DashboardStats from '@/components/Dashboard/DashboardStats'
import DashboardGrid from '@/components/Dashboard/DashboardGrid'

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardHeader />
      <Box sx={{ 
        p: 4, 
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 4
      }}>
        <DashboardStats />
        <DashboardGrid />
      </Box>
    </DashboardLayout>
  );
}
