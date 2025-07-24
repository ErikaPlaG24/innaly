'use client'
import { Button } from '@mui/material';

interface SiguienteButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function SiguienteButton({ onClick, disabled = false }: SiguienteButtonProps) {
  return (
    <div className="flex justify-center mt-6">
      <Button 
        variant="contained" 
        size="large"
        onClick={onClick}
        disabled={disabled}
        sx={{ 
          backgroundColor: '#1976d2',
          px: 5,
          py: 1.2,
          fontSize: '16px',
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: '25px',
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
          },
          '&:disabled': {
            backgroundColor: '#cccccc',
            boxShadow: 'none',
            transform: 'none'
          }
        }}
      >
        Siguiente
      </Button>
    </div>
  );
}
