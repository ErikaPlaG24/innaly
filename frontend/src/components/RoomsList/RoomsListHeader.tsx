'use client';

import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

interface RoomsListHeaderProps {
  onCreateClick?: () => void;
}

const RoomsListHeader: React.FC<RoomsListHeaderProps> = ({ onCreateClick }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 3,
        flexWrap: 'wrap',
        gap: 2
      }}
    >
      <Typography variant="h4" component="h1" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
        Lista de Habitaciones
      </Typography>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        sx={{
          backgroundColor: '#2196f3',
          '&:hover': {
            backgroundColor: '#1976d2'
          },
          borderRadius: 2,
          px: 3,
          py: 1
        }}
        onClick={onCreateClick || (() => {
          console.log('Crear nueva habitación');
        })}
      >
        Nueva habitación
      </Button>
    </Box>
  );
};

export default RoomsListHeader;
