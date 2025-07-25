'use client'
import { Button, Box } from '@mui/material';
import { Print, Save, Visibility } from '@mui/icons-material';
import Link from 'next/link';

interface BotonesAccionProps {
  onImprimir: () => void;
  onGuardar: () => void;
}

export default function BotonesAccion({ onImprimir, onGuardar }: BotonesAccionProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, alignItems: 'center', mt: 3 }}>
      <Button 
        variant="contained"
        size="medium"
        onClick={onImprimir}
        startIcon={<Print />}
        sx={{ 
          backgroundColor: '#64b5f6',
          px: 4,
          py: 1,
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: '20px',
          minWidth: '140px',
          boxShadow: '0 4px 16px rgba(100, 181, 246, 0.3)',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: '#42a5f5',
            boxShadow: '0 6px 20px rgba(100, 181, 246, 0.4)',
            transform: 'translateY(-2px)'
          },
          '&:active': {
            transform: 'translateY(0px)',
            boxShadow: '0 3px 12px rgba(100, 181, 246, 0.3)'
          }
        }}
      >
        Imprimir
      </Button>

      <Button 
        variant="contained"
        size="medium"
        onClick={onGuardar}
        startIcon={<Save />}
        sx={{ 
          backgroundColor: '#1976d2',
          px: 4,
          py: 1,
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: '20px',
          minWidth: '140px',
          boxShadow: '0 6px 20px rgba(25, 118, 210, 0.3)',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: '#1565c0',
            boxShadow: '0 8px 25px rgba(25, 118, 210, 0.4)',
            transform: 'translateY(-2px)'
          },
          '&:active': {
            transform: 'translateY(0px)',
            boxShadow: '0 4px 15px rgba(25, 118, 210, 0.3)'
          }
        }}
      >
        Guardar
      </Button>

      <Link href="/customer/mis-reservas" passHref>
        <Button 
          variant="outlined"
          size="medium"
          startIcon={<Visibility />}
          sx={{ 
            color: '#1976d2',
            borderColor: '#1976d2',
            px: 4,
            py: 1,
            fontSize: '14px',
            fontWeight: 600,
            textTransform: 'none',
            borderRadius: '20px',
            minWidth: '140px',
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: 'rgba(25, 118, 210, 0.1)',
              borderColor: '#1565c0',
              transform: 'translateY(-2px)'
            }
          }}
        >
          Ver mis reservas
        </Button>
      </Link>
    </Box>
  );
}
