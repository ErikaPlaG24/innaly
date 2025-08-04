'use client'
import { Box, List, ListItem, ListItemIcon, ListItemText, Typography, Avatar } from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Hotel as HotelIcon,
  Room as RoomIcon,
  Payment as PaymentIcon,
  Assessment as ReportsIcon,
  People as PeopleIcon,
  PersonAdd as GuestIcon,
  Person as PersonIcon,
  ExitToApp as ExitIcon
} from '@mui/icons-material';
import { useRouter, usePathname } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { logout } from '@/store/slices/authSlice';
import { getRolePermissions, getRoleName } from '@/utils/permissions';

const allMenuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon />, path: '/admin/dashboard', permission: 'canViewDashboard' },
  { id: 'reservas', label: 'Reservas', icon: <HotelIcon />, path: '/admin/bookings', permission: 'canViewBookings' },
  { id: 'habitaciones', label: 'Habitaciones', icon: <RoomIcon />, path: '/admin/roomslist', permission: 'canViewRooms' },
  { id: 'huespedes', label: 'Huéspedes', icon: <GuestIcon />, path: '/admin/guests', permission: 'canViewGuests' },
  { id: 'pagos', label: 'Pagos', icon: <PaymentIcon />, path: '/admin/payments', permission: 'canViewPayments' },
  { id: 'reportes', label: 'Reportes', icon: <ReportsIcon />, path: '/admin/reports', permission: 'canViewReports' },
  { id: 'staff', label: 'Staff', icon: <PeopleIcon />, path: '/admin/staff', permission: 'canViewStaff' }
];

export default function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { user, userType } = useSelector((state: RootState) => state.auth);

  // Obtener permisos del usuario basados en su rol
  const userPermissions = user ? getRolePermissions(user.role_id) : null;
  
  // Filtrar elementos del menú basados en permisos
  const menuItems = allMenuItems.filter(item => {
    if (!userPermissions) return false;
    return userPermissions[item.permission as keyof typeof userPermissions];
  });

  const getActiveSection = () => {
    const currentPath = pathname;
    const activeItem = menuItems.find((item: any) => item.path === currentPath);
    return activeItem?.id || 'dashboard';
  };

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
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
        {menuItems.map((item: any) => (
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
        {/* Usuario clickeable para ir al perfil */}
        <Box 
          onClick={() => handleNavigation('/admin/profile')}
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            marginBottom: 2,
            cursor: 'pointer',
            padding: '8px 12px',
            borderRadius: '8px',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.08)'
            },
            transition: 'background-color 0.2s ease'
          }}
        >
          <Avatar
            src={user?.profile_photo 
              ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'}/api/filestorage/${user.profile_photo}`
              : undefined
            }
            sx={{
              width: 32,
              height: 32,
              backgroundColor: 'rgba(255,255,255,0.2)',
              marginRight: 2,
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            {!user?.profile_photo && user ? `${user.first_name[0]}${user.last_name[0]}` : 'N'}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ 
              color: 'white', 
              fontSize: '14px',
              fontWeight: 500 
            }}>
              {user ? `${user.first_name} ${user.last_name}` : 'Usuario'}
            </Typography>
            <Typography sx={{ 
              color: 'rgba(255,255,255,0.7)', 
              fontSize: '12px'
            }}>
              {user ? getRoleName(user.role_id) : 'Usuario'}
            </Typography>
          </Box>
        </Box>
        
        <ListItem
          onClick={handleLogout}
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
