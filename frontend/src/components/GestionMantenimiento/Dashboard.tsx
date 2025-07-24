'use client'
import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Breadcrumbs,
  Link
} from '@mui/material';
import Sidebar from './Sidebar';
import MantenimientoContent from './MantenimientoContent';

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />

      {/* Main Content */}
      <Box sx={{ flex: 1, marginLeft: '280px' }}>
        {/* Header with Breadcrumbs */}
        <Box sx={{ 
          backgroundColor: 'white', 
          borderBottom: '1px solid #e0e0e0',
          padding: '20px 30px',
          marginBottom: 0
        }}>
          <Breadcrumbs sx={{ marginBottom: 1 }}>
            <Link 
              underline="hover" 
              color="inherit" 
              href="#"
              sx={{ fontSize: '14px', color: '#666' }}
            >
              Admin/Staff
            </Link>
            <Typography sx={{ fontSize: '14px', color: '#333', fontWeight: 500 }}>
              {activeSection === 'dashboard' ? 'Dashboard' : 
               activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
            </Typography>
          </Breadcrumbs>
          
          {activeSection === 'dashboard' ? (
            <></>
          ) : activeSection !== 'mantenimiento' && (
            <Typography 
              variant="h4" 
              sx={{ 
                fontWeight: 'bold', 
                color: '#333',
                fontSize: '32px'
              }}
            >
              {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
            </Typography>
          )}
        </Box>

        {/* Content Area */}
        <Box sx={{ padding: '30px' }}>
          {activeSection === 'dashboard' && (
            <MantenimientoContent />
          )}

          {/* Mantenimiento Content */}
          {activeSection === 'mantenimiento' && (
            <MantenimientoContent />
          )}

          {/* Other sections */}
          {activeSection !== 'dashboard' && activeSection !== 'mantenimiento' && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '400px',
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid #e0e0e0'
              }}
            >
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" sx={{ color: '#666', marginBottom: 2 }}>
                  Sección: {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
                </Typography>
                <Typography sx={{ color: '#999' }}>
                  Esta sección está en desarrollo
                </Typography>
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
