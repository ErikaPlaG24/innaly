'use client';

import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const ReportsHeader: React.FC = () => {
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
        Panel de reportes
      </Typography>
      <Button
        variant="contained"
        startIcon={<FileDownloadIcon />}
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
        Exportar
      </Button>
    </Box>
  );
};

export default ReportsHeader;
