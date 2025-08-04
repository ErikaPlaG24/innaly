'use client'
import { Box, Paper, Typography } from '@mui/material';
import { 
  Hotel as ReservasIcon,
  Bed as HabitacionesIcon,
  Payment as PagosIcon,
  Assessment as ReportesIcon,
  People as StaffIcon
} from '@mui/icons-material';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { getRolePermissions } from '@/utils/permissions';

const allGridItems = [
  {
    title: 'Reservas',
    icon: <ReservasIcon sx={{ fontSize: 48, color: '#1976d2' }} />,
    href: '/admin/bookings',
    color: '#1976d2',
    permission: 'canViewBookings'
  },
  {
    title: 'Habitaciones',
    icon: <HabitacionesIcon sx={{ fontSize: 48, color: '#2e7d32' }} />,
    href: '/admin/roomslist',
    color: '#2e7d32',
    permission: 'canViewRooms'
  },
  {
    title: 'Pagos',
    icon: <PagosIcon sx={{ fontSize: 48, color: '#ed6c02' }} />,
    href: '/admin/payments',
    color: '#ed6c02',
    permission: 'canViewPayments'
  },
  {
    title: 'Reportes',
    icon: <ReportesIcon sx={{ fontSize: 48, color: '#f57c00' }} />,
    href: '/admin/reports',
    color: '#f57c00',
    permission: 'canViewReports'
  },
  {
    title: 'Staff',
    icon: <StaffIcon sx={{ fontSize: 48, color: '#d32f2f' }} />,
    href: '/admin/staff',
    color: '#d32f2f',
    permission: 'canViewStaff'
  }
];

export default function DashboardGrid() {
  const { user } = useSelector((state: RootState) => state.auth);
  
  // Obtener permisos del usuario basados en su rol
  const userPermissions = user ? getRolePermissions(user.role_id) : null;
  
  // Filtrar elementos del grid basados en permisos
  const gridItems = allGridItems.filter(item => {
    if (!userPermissions) return false;
    return userPermissions[item.permission as keyof typeof userPermissions];
  });

  return (
    <Box sx={{ width: '100%' }}>
      <Typography 
        variant="h5" 
        component="h2" 
        sx={{ 
          fontWeight: 'bold',
          color: '#333',
          mb: 3
        }}
      >
        Accesos Rápidos
      </Typography>
      
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: {
          xs: 'repeat(1, 1fr)',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)'
        },
        gap: 3,
        width: '100%',
        maxWidth: '1200px'
      }}>
        {gridItems.map((item: any, index: number) => (
          <Link 
            key={index} 
            href={item.href} 
            style={{ textDecoration: 'none' }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 3,
                backgroundColor: 'white',
                borderRadius: '16px',
                border: '1px solid #e0e0e0',
                height: '150px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                  transform: 'translateY(-4px)',
                  backgroundColor: `${item.color}05`,
                  borderColor: item.color,
                  '& .icon-container': {
                    backgroundColor: `${item.color}20`,
                    transform: 'scale(1.1)'
                  },
                  '& .title': {
                    color: item.color
                  }
                }
              }}
            >
              <Box 
                className="icon-container"
                sx={{ 
                  backgroundColor: `${item.color}10`,
                  borderRadius: '16px',
                  p: 2,
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease-in-out'
                }}
              >
                {item.icon}
              </Box>
              <Typography 
                className="title"
                variant="h6" 
                component="h3" 
                sx={{ 
                  fontWeight: 600,
                  color: '#333',
                  fontSize: '16px',
                  transition: 'all 0.3s ease-in-out'
                }}
              >
                {item.title}
              </Typography>
            </Paper>
          </Link>
        ))}
      </Box>
    </Box>
  );
}
