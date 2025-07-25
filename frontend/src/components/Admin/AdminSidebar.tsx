'use client'
import { Box, List, ListItem, ListItemIcon, ListItemText, Typography, Avatar } from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Hotel as HotelIcon,
  Room as RoomIcon,
  Payment as PaymentIcon,
  Build as BuildIcon,
  Assessment as ReportsIcon,
  People as PeopleIcon,
  ExitToApp as ExitIcon
} from '@mui/icons-material';
import { useRouter, usePathname } from 'next/navigation';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon />, path: '/admin/dashboard' },
  { id: 'reservas', label: 'Reservas', icon: <HotelIcon />, path: '/admin/bookings' },
  { id: 'habitaciones', label: 'Habitaciones', icon: <RoomIcon />, path: '/admin/roomslist' },
  { id: 'pagos', label: 'Pagos', icon: <PaymentIcon />, path: '/admin/payments' },
  { id: 'mantenimiento', label: 'Mantenimiento', icon: <BuildIcon />, path: '/admin/gestionMantenimiento' },
  { id: 'reportes', label: 'Reportes', icon: <ReportsIcon />, path: '/admin/reports' },
  { id: 'staff', label: 'Staff', icon: <PeopleIcon />, path: '/admin/staff' }
];

export default function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const getActiveSection = () => {
    const currentPath = pathname;
    const activeItem = menuItems.find(item => item.path === currentPath);
    return activeItem?.id || 'dashboard';
  };

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const activeSection = getActiveSection();

  return (
    <Box
      sx={{
        width: '280px',
        height: '100vh',
        backgroundColor: '#2196f3',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1000
      }}
    >
      {/* Header */}
      <Box
        sx={{
          padding: '24px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 'bold',
            color: 'white',
            fontSize: '28px',
            letterSpacing: '0.5px'
          }}
        >
          Innaly
        </Typography>
      </Box>

      {/* Menu Items */}
      <List sx={{ flex: 1, padding: '16px 0' }}>
        {menuItems.map((item) => (
          <ListItem
            key={item.id}
            onClick={() => handleNavigation(item.path)}
            sx={{
              cursor: 'pointer',
              padding: '12px 20px',
              margin: '2px 12px',
              borderRadius: '8px',
              backgroundColor: activeSection === item.id ? 'rgba(255,255,255,0.15)' : 'transparent',
              '&:hover': {
                backgroundColor: activeSection === item.id ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.08)'
              },
              transition: 'background-color 0.2s ease'
            }}
          >
            <ListItemIcon sx={{ 
              color: 'white', 
              minWidth: '40px',
              '& .MuiSvgIcon-root': {
                fontSize: '20px'
              }
            }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              sx={{
                '& .MuiListItemText-primary': {
                  fontSize: '16px',
                  fontWeight: activeSection === item.id ? 600 : 500,
                  color: 'white'
                }
              }}
            />
          </ListItem>
        ))}
      </List>

      {/* Bottom Section - User Profile */}
      <Box sx={{ 
        padding: '20px',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 2 }}>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              backgroundColor: 'rgba(255,255,255,0.2)',
              marginRight: 2,
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            N
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ 
              color: 'white', 
              fontSize: '14px',
              fontWeight: 500 
            }}>
              Admin
            </Typography>
          </Box>
        </Box>
        
        <ListItem
          onClick={() => console.log('Cerrar sesión')}
          sx={{
            cursor: 'pointer',
            padding: '8px 12px',
            borderRadius: '8px',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.08)'
            },
            transition: 'background-color 0.2s ease'
          }}
        >
          <ListItemIcon sx={{ 
            color: 'white', 
            minWidth: '36px',
            '& .MuiSvgIcon-root': {
              fontSize: '18px'
            }
          }}>
            <ExitIcon />
          </ListItemIcon>
          <ListItemText
            primary="Cerrar Sesión"
            sx={{
              '& .MuiListItemText-primary': {
                fontSize: '14px',
                fontWeight: 500,
                color: 'white'
              }
            }}
          />
        </ListItem>
      </Box>
    </Box>
  );
}
