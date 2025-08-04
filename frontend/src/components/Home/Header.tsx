'use client'
import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Button, Box, Avatar, Menu, MenuItem, Divider } from '@mui/material';
import { Person as PersonIcon } from '@mui/icons-material';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { RootState } from '@/store/store';
import { logout } from '@/store/slices/authSlice';

export default function Header() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { isAuthenticated, userType, user, guest } = useSelector((state: RootState) => state.auth);
  const [isMounted, setIsMounted] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
    setAnchorEl(null);
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const getUserDisplayName = () => {
    if (userType === 'staff' && user) {
      return `${user.first_name} ${user.last_name}`;
    } else if (userType === 'guest' && guest) {
      return `${guest.first_name} ${guest.last_name}`;
    }
    return '';
  };

  const getProfilePhotoUrl = () => {
    const photoFileUrl = userType === 'staff' ? user?.profile_photo : guest?.profile_photo;
    return photoFileUrl 
      ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'}/api/filestorage/${photoFileUrl}`
      : null;
  };

  const getProfilePath = () => {
    return userType === 'staff' ? '/admin/profile' : '/customer/profile';
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        backgroundColor: 'rgba(33, 150, 243, 0.9)', 
        boxShadow: 'none',
        backdropFilter: 'blur(10px)'
      }}
    >
      <Toolbar className="justify-between max-w-7xl mx-auto w-full px-4">
        <Link href="/" className="text-2xl font-bold text-white hover:text-blue-200 transition-colors">
          Innaly
        </Link>
        <Box className="flex items-center space-x-4">
          <Box className="hidden md:flex space-x-8">
            <Link href="/customer/rooms" passHref>
              <Button 
                sx={{ 
                  color: 'white', 
                  fontWeight: 500,
                  textTransform: 'none',
                  fontSize: '16px',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  }
                }}
              >
                Habitaciones
              </Button>
            </Link>
            
            {/* Mis Reservas - solo visible si el usuario está autenticado como guest */}
            {isMounted && isAuthenticated && userType === 'guest' && (
              <Link href="/customer/mis-reservas" passHref>
                <Button 
                  sx={{ 
                    color: 'white', 
                    fontWeight: 500,
                    textTransform: 'none',
                    fontSize: '16px',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)'
                    }
                  }}
                >
                  Mis Reservas
                </Button>
              </Link>
            )}
          </Box>
          
          {/* Botones de autenticación */}
          <Box className="flex items-center space-x-3">
            {!isMounted ? (
              // Placeholder durante la hidratación
              <div className="w-32 h-10" />
            ) : !isAuthenticated ? (
              // Usuario no autenticado - mostrar Login y Registro
              <>
                <Link href="/login" passHref>
                  <Button 
                    variant="outlined"
                    sx={{ 
                      color: 'white', 
                      borderColor: 'white',
                      fontWeight: 600,
                      textTransform: 'none',
                      fontSize: '14px',
                      px: 3,
                      py: 1,
                      borderRadius: '8px',
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        borderColor: 'white'
                      }
                    }}
                  >
                    Iniciar Sesión
                  </Button>
                </Link>
                
                <Link href="/register" passHref>
                  <Button 
                    variant="contained"
                    sx={{ 
                      backgroundColor: 'white',
                      color: '#1976d2',
                      fontWeight: 600,
                      textTransform: 'none',
                      fontSize: '14px',
                      px: 3,
                      py: 1,
                      borderRadius: '8px',
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        transform: 'translateY(-1px)'
                      },
                      transition: 'all 0.2s ease-in-out'
                    }}
                  >
                    Registrarse
                  </Button>
                </Link>
              </>
            ) : (
              // Usuario autenticado - mostrar avatar y menú
              <>
                {/* Prevenir acceso a admin si es guest */}
                {userType === 'staff' && (
                  <Link href="/admin/dashboard" passHref>
                    <Button 
                      sx={{ 
                        color: 'white', 
                        fontWeight: 500,
                        textTransform: 'none',
                        fontSize: '14px',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.1)'
                        }
                      }}
                    >
                      Panel Admin
                    </Button>
                  </Link>
                )}
                
                {/* Avatar y menú de usuario */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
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
                      {!getProfilePhotoUrl() && (
                        userType === 'staff' && user 
                          ? `${user.first_name[0]}${user.last_name[0]}`
                          : guest 
                          ? `${guest.first_name[0]}${guest.last_name[0]}`
                          : <PersonIcon />
                      )}
                    </Avatar>
                    <span>{getUserDisplayName()}</span>
                  </Button>
                </Box>

                {/* Menú desplegable */}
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
                  <Link href={getProfilePath()} passHref>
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
              </>
            )}
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
