'use client';

import React, { useState } from 'react';
import { Container } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import ReportsHeader from '@/components/Reports/ReportsHeader';
import ReportsFilters from '@/components/Reports/ReportsFilters';
import ReportsChartNew from '@/components/Reports/ReportsChartNew';

function ReportsPage() {
  const [reportType, setReportType] = useState('occupancy');
  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() - 30); // 30 días atrás
    return today.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  return (
    <AdminLayout 
      title=""
      breadcrumbItems={[{ label: 'Admin' }, { label: 'Reportes' }]}
    >
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <ReportsHeader />
        
        <ReportsFilters
          reportType={reportType}
          setReportType={setReportType}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
        />
        
        <ReportsChartNew
          reportType={reportType}
          startDate={startDate}
          endDate={endDate}
        />
      </Container>
    </AdminLayout>
  );
}

export default ReportsPage;
