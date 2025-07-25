'use client';

import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const BookingsHeader: React.FC = () => {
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
        Lista de reservas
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
      >
        Nueva reserva
      </Button>
    </Box>
  );
};

export default BookingsHeader;
