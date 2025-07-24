'use client'
import { Box, Typography, Breadcrumbs, Link } from '@mui/material';
import { NavigateNext as NavigateNextIcon } from '@mui/icons-material';

export default function DashboardHeader() {
  return (
    <Box sx={{ 
      backgroundColor: 'white',
      borderBottom: '1px solid #e0e0e0',
      p: 3
    }}>
      {/* Breadcrumbs */}
      <Breadcrumbs 
        separator={<NavigateNextIcon fontSize="small" />}
        sx={{ mb: 2 }}
      >
        <Link 
          underline="hover" 
          color="inherit" 
          href="/dashboard"
          sx={{ fontSize: '14px', color: '#666' }}
        >
          Admin/Staff
        </Link>
        <Typography 
          color="text.primary" 
          sx={{ fontSize: '14px', fontWeight: 500 }}
        >
          Dashboard
        </Typography>
      </Breadcrumbs>

      {/* Título principal */}
      <Typography 
        variant="h4" 
        component="h1" 
        sx={{ 
          fontWeight: 'bold',
          color: '#333',
          mb: 1
        }}
      >
        Dashboard
      </Typography>
      
      <Typography 
        variant="body1" 
        sx={{ 
          color: '#666',
          fontSize: '16px'
        }}
      >
        Bienvenido al panel de administración de Innaly
      </Typography>
    </Box>
  );
}
