'use client'
import React from 'react';
import { 
  Box, 
  AppBar, 
  Toolbar, 
  Button, 
  Avatar, 
  Menu, 
  MenuItem, 
  Divider, 
  Typography 
} from '@mui/material';
import { 
  Person as PersonIcon,
  CalendarToday as CalendarIcon 
} from '@mui/icons-material';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { RootState } from '@/store/store';
import { logout } from '@/store/slices/authSlice';

interface GuestNavigationProps {
  currentPage?: string;
}

export default function GuestNavigation({ currentPage }: GuestNavigationProps) {
  const dispatch = useDispatch();
  const router = useRouter();
  const { guest } = useSelector((state: RootState) => state.auth);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
    setAnchorEl(null);
  };

  const getProfilePhotoUrl = () => {
    return guest?.profile_photo 
      ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'}/api/filestorage/${guest.profile_photo}`
      : null;
  };

  if (!guest) return null;

  return (
    <Box 
      sx={{ 
        backgroundColor: 'rgba(33, 150, 243, 0.9)', 
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
        mb: 3,
        mx: 2
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        {/* Logo/Brand */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Typography 
            variant="h6" 
            sx={{ 
              color: 'white', 
              fontWeight: 'bold',
              '&:hover': { color: 'rgba(255,255,255,0.8)' }
            }}
          >
            Innaly
          </Typography>
        </Link>

        {/* Navigation Links */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Link href="/customer/rooms" passHref>
            <Button 
              sx={{ 
                color: 'white',
                textTransform: 'none',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Habitaciones
            </Button>
          </Link>
          
          <Link href="/customer/mis-reservas" passHref>
            <Button 
              startIcon={<CalendarIcon />}
              sx={{ 
                color: 'white',
                textTransform: 'none',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Mis Reservas
            </Button>
          </Link>

          {/* User Menu */}
          <Button
            onClick={handleProfileMenuOpen}
            sx={{ 
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: 'white',
              textTransform: 'none',
              borderRadius: '20px',
              px: 2,
              py: 0.5,
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              }
            }}
          >
            <Avatar
              src={getProfilePhotoUrl() || undefined}
              sx={{
                width: 32,
                height: 32,
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                fontSize: '14px'
              }}
            >
              {!getProfilePhotoUrl() && `${guest.first_name[0]}${guest.last_name[0]}`}
            </Avatar>
            <Typography variant="body2">
              {guest.first_name} {guest.last_name}
            </Typography>
          </Button>

          {/* Menu desplegable */}
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleProfileMenuClose}
            PaperProps={{
              sx: {
                mt: 1,
                borderRadius: '12px',
                minWidth: '200px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
              }
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <Link href="/customer/profile" passHref>
              <MenuItem onClick={handleProfileMenuClose}>
                <PersonIcon sx={{ mr: 2, color: '#666' }} />
                Mi Perfil
              </MenuItem>
            </Link>
            <Divider />
            <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
              Cerrar Sesión
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </Box>
  );
}
