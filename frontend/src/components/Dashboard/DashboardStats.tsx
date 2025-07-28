'use client'
import { Box, Paper, Typography } from '@mui/material';
import { 
  TrendingUp as TrendingUpIcon,
  AttachMoney as MoneyIcon,
  Hotel as HotelIcon
} from '@mui/icons-material';

interface DashboardStatsProps {
  dashboardData?: {
    totalBookings: number;
    totalRooms: number;
    occupiedRooms: number;
    availableRooms: number;
    pendingBookings: number;
    confirmedBookings: number;
    totalPayments: number;
  };
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ dashboardData }) => {
  const statsData = [
    {
      title: 'Total Reservas',
      value: dashboardData?.totalBookings || 0,
      icon: <HotelIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
      color: '#1976d2'
    },
    {
      title: 'Habitaciones Disponibles',
      value: dashboardData?.availableRooms || 0,
      icon: <HotelIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
      color: '#2e7d32'
    },
    {
      title: 'Habitaciones Ocupadas',
      value: dashboardData?.occupiedRooms || 0,
      icon: <HotelIcon sx={{ fontSize: 40, color: '#f57c00' }} />,
      color: '#f57c00'
    },
    {
      title: 'Reservas Pendientes',
      value: dashboardData?.pendingBookings || 0,
      icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#d32f2f' }} />,
      color: '#d32f2f'
    }
  ];

  return (
    <Box sx={{ 
      display: 'grid', 
      gridTemplateColumns: { 
        xs: '1fr', 
        sm: 'repeat(3, 1fr)'
      },
      gap: 3,
      width: '100%'
    }}>
      {statsData.map((stat, index) => (
        <Paper
          key={index}
          elevation={0}
          sx={{
            p: 3,
            backgroundColor: 'white',
            borderRadius: '16px',
            border: '1px solid #e0e0e0',
            height: '100%',
            transition: 'all 0.2s ease-in-out',
            '&:hover': {
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
              transform: 'translateY(-2px)'
            }
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography 
                variant="h3" 
                component="div" 
                sx={{ 
                  fontWeight: 'bold',
                  color: stat.color,
                  mb: 1
                }}
              >
                {stat.value}
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: '#666',
                  fontSize: '14px',
                  fontWeight: 500
                }}
              >
                {stat.title}
              </Typography>
            </Box>
            <Box sx={{ 
              backgroundColor: `${stat.color}10`,
              borderRadius: '12px',
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {stat.icon}
            </Box>
          </Box>
        </Paper>
      ))}
    </Box>
  );
};

export default DashboardStats;
