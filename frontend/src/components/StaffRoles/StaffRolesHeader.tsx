'use client';

import React from 'react';
import { Box, Typography, Button, Tabs, Tab } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

interface StaffRolesHeaderProps {
  activeTab: number;
  setActiveTab: (value: number) => void;
}

const StaffRolesHeader: React.FC<StaffRolesHeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <Box sx={{ mb: 3 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
          flexWrap: 'wrap',
          gap: 2
        }}
      >
        <Typography variant="h4" component="h1" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
          Gestión de Personal y Roles
        </Typography>
        <Button
          variant="contained"
          startIcon={activeTab === 0 ? <PersonAddIcon /> : <AddIcon />}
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
          {activeTab === 0 ? 'Nuevo empleado' : 'Nuevo rol'}
        </Button>
      </Box>
      
      <Tabs
        value={activeTab}
        onChange={(_, newValue) => setActiveTab(newValue)}
        sx={{
          '& .MuiTab-root': {
            color: '#1976d2',
            fontWeight: 'bold',
            '&.Mui-selected': {
              color: '#2196f3'
            }
          },
          '& .MuiTabs-indicator': {
            backgroundColor: '#2196f3'
          }
        }}
      >
        <Tab label="Personal" />
        <Tab label="Roles y Permisos" />
      </Tabs>
    </Box>
  );
};

export default StaffRolesHeader;
