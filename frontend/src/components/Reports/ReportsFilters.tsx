'use client';

import React from 'react';
import { Box, FormControl, Select, MenuItem, TextField } from '@mui/material';

interface ReportsFiltersProps {
  reportType: string;
  setReportType: (value: string) => void;
  dateFilter: string;
  setDateFilter: (value: string) => void;
}

const ReportsFilters: React.FC<ReportsFiltersProps> = ({
  reportType,
  setReportType,
  dateFilter,
  setDateFilter
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        mb: 3,
        flexWrap: 'wrap'
      }}
    >
      <FormControl sx={{ minWidth: 200 }}>
        <Select
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
          displayEmpty
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2
            }
          }}
        >
          <MenuItem value="">Tipo de reporte</MenuItem>
          <MenuItem value="occupancy">Ocupación</MenuItem>
          <MenuItem value="revenue">Ingresos</MenuItem>
          <MenuItem value="guests">Huéspedes</MenuItem>
          <MenuItem value="maintenance">Mantenimiento</MenuItem>
        </Select>
      </FormControl>
      
      <TextField
        type="date"
        value={dateFilter}
        onChange={(e) => setDateFilter(e.target.value)}
        sx={{
          minWidth: 200,
          '& .MuiOutlinedInput-root': {
            borderRadius: 2
          }
        }}
        InputLabelProps={{
          shrink: true,
        }}
      />
    </Box>
  );
};

export default ReportsFilters;
