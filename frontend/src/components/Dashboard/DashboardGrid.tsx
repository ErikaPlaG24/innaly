'use client'
import { Box, Paper, Typography } from '@mui/material';
import { 
  Hotel as ReservasIcon,
  Bed as HabitacionesIcon,
  Payment as PagosIcon,
  Build as MantenimientoIcon,
  Assessment as ReportesIcon,
  People as StaffIcon
} from '@mui/icons-material';
import Link from 'next/link';

const gridItems = [
  {
    title: 'Reservas',
    icon: <ReservasIcon sx={{ fontSize: 48, color: '#1976d2' }} />,
    href: '/dashboard/reservas',
    color: '#1976d2'
  },
  {
    title: 'Habitaciones',
    icon: <HabitacionesIcon sx={{ fontSize: 48, color: '#2e7d32' }} />,
    href: '/dashboard/habitaciones',
    color: '#2e7d32'
  },
  {
    title: 'Pagos',
    icon: <PagosIcon sx={{ fontSize: 48, color: '#ed6c02' }} />,
    href: '/dashboard/pagos',
    color: '#ed6c02'
  },
  {
    title: 'Mantenimiento',
    icon: <MantenimientoIcon sx={{ fontSize: 48, color: '#9c27b0' }} />,
    href: '/dashboard/mantenimiento',
    color: '#9c27b0'
  },
  {
    title: 'Reportes',
    icon: <ReportesIcon sx={{ fontSize: 48, color: '#f57c00' }} />,
    href: '/dashboard/reportes',
    color: '#f57c00'
  },
  {
    title: 'Staff',
    icon: <StaffIcon sx={{ fontSize: 48, color: '#d32f2f' }} />,
    href: '/dashboard/staff',
    color: '#d32f2f'
  }
];

export default function DashboardGrid() {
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
        {gridItems.map((item, index) => (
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
