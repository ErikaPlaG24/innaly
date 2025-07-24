'use client'
import { Box, Typography, Button } from '@mui/material';
import { Add } from '@mui/icons-material';

interface HeaderMantenimientoProps {
  onAgendarMantenimiento: () => void;
}

export default function HeaderMantenimiento({ onAgendarMantenimiento }: HeaderMantenimientoProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
        paddingBottom: 2
      }}
    >
      <Typography
        variant="h3"
        component="h1"
        sx={{
          fontSize: { xs: '24px', md: '28px' },
          color: '#333',
          fontWeight: 700,
          letterSpacing: '-0.5px'
        }}
      >
        Gestión de mantenimiento
      </Typography>

      <Button
        variant="contained"
        size="large"
        onClick={onAgendarMantenimiento}
        startIcon={<Add />}
        sx={{
          backgroundColor: '#1976d2',
          px: 3,
          py: 1.2,
          fontSize: '16px',
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: '25px',
          boxShadow: '0 4px 16px rgba(25, 118, 210, 0.3)',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: '#1565c0',
            boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)',
            transform: 'translateY(-2px)'
          },
          '&:active': {
            transform: 'translateY(0px)',
            boxShadow: '0 3px 12px rgba(25, 118, 210, 0.3)'
          }
        }}
      >
        Agendar mantenimiento
      </Button>
    </Box>
  );
}
