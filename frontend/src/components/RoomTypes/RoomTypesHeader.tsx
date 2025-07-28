'use client';

import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

interface RoomTypesHeaderProps {
  onCreateClick: () => void;
}

const RoomTypesHeader: React.FC<RoomTypesHeaderProps> = ({ onCreateClick }) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      mb: 3,
      flexWrap: 'wrap',
      gap: 2
    }}>
      <Typography variant="h4" component="h1" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
        Tipos de Habitaciones
      </Typography>
      
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onCreateClick}
        sx={{
          backgroundColor: '#2196f3',
          '&:hover': {
            backgroundColor: '#1976d2'
          },
          borderRadius: 2,
          px: 3,
          py: 1
        }}
      >
        Nuevo Tipo
      </Button>
    </Box>
  );
};

export default RoomTypesHeader;
