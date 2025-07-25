'use client';

import React, { useState } from 'react';
import { Container } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import ReportsHeader from '@/components/Reports/ReportsHeader';
import ReportsFilters from '@/components/Reports/ReportsFilters';
import ReportsChart from '@/components/Reports/ReportsChart';

export default function ReportsPage() {
  const [reportType, setReportType] = useState('');
  const [dateFilter, setDateFilter] = useState('2024-09-02');

  return (
    <AdminLayout 
      title="Panel de reportes"
      breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Reportes' }]}
    >
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <ReportsHeader />
        
        <ReportsFilters
          reportType={reportType}
          setReportType={setReportType}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
        />
        
        <ReportsChart />
      </Container>
    </AdminLayout>
  );
}
