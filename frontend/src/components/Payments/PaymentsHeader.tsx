'use client';

import React, { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PaymentFormModal from './PaymentFormModal';

const PaymentsHeader: React.FC = () => {
  const [formModalOpen, setFormModalOpen] = useState(false);

  const handleCreateClick = () => {
    setFormModalOpen(true);
  };

  return (
    <>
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
          Lista de pagos
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateClick}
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
          Nuevo pago
        </Button>
      </Box>

      {/* Modal de formulario para crear pago */}
      <PaymentFormModal
        open={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        payment={null}
        mode="create"
      />
    </>
  );
};

export default PaymentsHeader;
