'use client';

import React, { useState } from 'react';
import { Box, Typography, Button, Tabs, Tab } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import StaffFormModal from './StaffFormModal';
import RoleFormModal from './RoleFormModal';

interface StaffRolesHeaderProps {
  activeTab: number;
  setActiveTab: (value: number) => void;
}

const StaffRolesHeader: React.FC<StaffRolesHeaderProps> = ({ activeTab, setActiveTab }) => {
  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);

  const handleButtonClick = () => {
    if (activeTab === 0) {
      // Abrir modal para crear empleado
      setStaffModalOpen(true);
    } else {
      // Abrir modal para crear rol
      setRoleModalOpen(true);
    }
  };

  return (
    <>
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
            onClick={handleButtonClick}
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

      {/* Modal para crear/editar empleado */}
      <StaffFormModal
        open={staffModalOpen}
        onClose={() => setStaffModalOpen(false)}
        employee={null}
        mode="create"
      />

      {/* Modal para crear rol */}
      <RoleFormModal
        open={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
        role={null}
        mode="create"
      />
    </>
  );
};

export default StaffRolesHeader;
