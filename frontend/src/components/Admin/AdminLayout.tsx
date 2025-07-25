'use client'
import React from 'react';
import { 
  Box, 
  Typography, 
  Breadcrumbs,
  Link
} from '@mui/material';
import AdminSidebar from './AdminSidebar';

interface AdminLayoutProps {
  children: React.ReactNode;
  title?: string;
  breadcrumbItems?: { label: string; href?: string }[];
  showHeader?: boolean;
}

export default function AdminLayout({ 
  children, 
  title, 
  breadcrumbItems = [{ label: 'Admin/Staff' }, { label: 'Dashboard' }],
  showHeader = true 
}: AdminLayoutProps) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <Box sx={{ flex: 1, marginLeft: '280px' }}>
        {/* Header with Breadcrumbs */}
        {showHeader && (
          <Box sx={{ 
            backgroundColor: 'white', 
            borderBottom: '1px solid #e0e0e0',
            padding: '20px 30px',
            marginBottom: 0
          }}>
            <Breadcrumbs sx={{ marginBottom: 1 }}>
              {breadcrumbItems.map((item, index) => (
                index === breadcrumbItems.length - 1 ? (
                  <Typography 
                    key={index}
                    sx={{ fontSize: '14px', color: '#333', fontWeight: 500 }}
                  >
                    {item.label}
                  </Typography>
                ) : (
                  <Link 
                    key={index}
                    underline="hover" 
                    color="inherit" 
                    href={item.href || "#"}
                    sx={{ fontSize: '14px', color: '#666' }}
                  >
                    {item.label}
                  </Link>
                )
              ))}
            </Breadcrumbs>
            
            {title && (
              <Typography 
                variant="h4" 
                sx={{ 
                  fontWeight: 'bold', 
                  color: '#333',
                  fontSize: '32px'
                }}
              >
                {title}
              </Typography>
            )}
          </Box>
        )}

        {/* Content Area */}
        <Box sx={{ padding: '30px' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
