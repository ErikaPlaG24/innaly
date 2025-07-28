'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';

const ReportsHeader: React.FC = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        mb: 3
      }}
    >
      <Typography variant="h4" component="h1" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
        Panel de reportes
      </Typography>
    </Box>
  );
};

export default ReportsHeader;
