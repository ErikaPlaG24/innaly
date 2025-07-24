'use client'
import { ReactNode, useState } from 'react';
import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  Typography,
  IconButton,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { 
  Dashboard as DashboardIcon,
  Hotel as ReservasIcon,
  Bed as HabitacionesIcon,
  Payment as PagosIcon,
  Build as MantenimientoIcon,
  Assessment as ReportesIcon,
  People as StaffIcon,
  Menu as MenuIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';
import Link from 'next/link';

interface DashboardLayoutProps {
  children: ReactNode;
}

const drawerWidth = 260;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, href: '/dashboard' },
  { text: 'Reservas', icon: <ReservasIcon />, href: '/dashboard/reservas' },
  { text: 'Habitaciones', icon: <HabitacionesIcon />, href: '/dashboard/habitaciones' },
  { text: 'Pagos', icon: <PagosIcon />, href: '/dashboard/pagos' },
  { text: 'Mantenimiento', icon: <MantenimientoIcon />, href: '/dashboard/mantenimiento' },
  { text: 'Reportes', icon: <ReportesIcon />, href: '/dashboard/reportes' },
  { text: 'Staff', icon: <StaffIcon />, href: '/dashboard/staff' },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ 
      height: '100vh', 
      backgroundColor: '#f8f9fa',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Logo/Header del Sidebar */}
      <Box sx={{ 
        p: 3, 
        backgroundColor: '#1976d2',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Typography variant="h5" fontWeight="bold">
          Innaly
        </Typography>
      </Box>

      {/* Menú de navegación */}
      <Box sx={{ flex: 1, overflow: 'auto' }}>
        <List sx={{ px: 2, py: 3 }}>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <Link href={item.href} style={{ width: '100%', textDecoration: 'none' }}>
                <ListItemButton
                  sx={{
                    borderRadius: '12px',
                    py: 1.5,
                    px: 2,
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      '& .MuiListItemIcon-root': {
                        color: '#1976d2',
                      },
                      '& .MuiListItemText-primary': {
                        color: '#1976d2',
                        fontWeight: 600,
                      },
                    },
                    '&.Mui-selected': {
                      backgroundColor: 'rgba(25, 118, 210, 0.12)',
                      '& .MuiListItemIcon-root': {
                        color: '#1976d2',
                      },
                      '& .MuiListItemText-primary': {
                        color: '#1976d2',
                        fontWeight: 600,
                      },
                    }
                  }}
                >
                  <ListItemIcon sx={{ 
                    minWidth: 40,
                    color: '#666'
                  }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text}
                    primaryTypographyProps={{
                      fontSize: '15px',
                      fontWeight: 500,
                      color: '#333'
                    }}
                  />
                </ListItemButton>
              </Link>
            </ListItem>
          ))}
          
          {/* Botón de logout */}
          <ListItem disablePadding sx={{ mt: 4 }}>
            <Link href="/login" style={{ width: '100%', textDecoration: 'none' }}>
              <ListItemButton
                sx={{
                  borderRadius: '12px',
                  py: 1.5,
                  px: 2,
                  '&:hover': {
                    backgroundColor: 'rgba(211, 47, 47, 0.08)',
                    '& .MuiListItemIcon-root': {
                      color: '#d32f2f',
                    },
                    '& .MuiListItemText-primary': {
                      color: '#d32f2f',
                      fontWeight: 600,
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ 
                  minWidth: 40,
                  color: '#666'
                }}>
                  <LogoutIcon />
                </ListItemIcon>
                <ListItemText 
                  primary="Cerrar Sesión"
                  primaryTypographyProps={{
                    fontSize: '15px',
                    fontWeight: 500,
                    color: '#333'
                  }}
                />
              </ListItemButton>
            </Link>
          </ListItem>
        </List>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar para móvil */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: drawerWidth,
            border: 'none',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Sidebar para desktop */}
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerWidth,
          flexShrink: 0
        }}
      >
        <Drawer
          variant="permanent"
          sx={{
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              border: 'none',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              position: 'relative',
              height: '100vh',
              overflow: 'hidden'
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Contenido principal */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          backgroundColor: '#f5f7fa',
          minHeight: '100vh',
          width: { xs: '100%', md: `calc(100% - ${drawerWidth}px)` },
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Header móvil */}
        {isMobile && (
          <Box sx={{ 
            p: 2, 
            backgroundColor: 'white',
            borderBottom: '1px solid #e0e0e0',
            display: 'flex',
            alignItems: 'center'
          }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Innaly Dashboard
            </Typography>
          </Box>
        )}
        
        {children}
      </Box>
    </Box>
  );
}
