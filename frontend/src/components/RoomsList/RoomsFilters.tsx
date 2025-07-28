'use client';

import React from 'react';
import { Box, Chip, TextField, InputAdornment, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface RoomsFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  floorFilter: number | null;
  setFloorFilter: (value: number | null) => void;
  typeFilter: number | null;
  setTypeFilter: (value: number | null) => void;
  roomTypes: any[];
  availableFloors: number[];
}

const RoomsFilters: React.FC<RoomsFiltersProps> = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  floorFilter,
  setFloorFilter,
  typeFilter,
  setTypeFilter,
  roomTypes,
  availableFloors
}) => {
  const statusFilters = ['Todos', 'Disponible', 'Ocupada', 'Mantenimiento', 'Limpieza'];

  const statusMap: { [key: string]: string } = {
    'Disponible': 'available',
    'Ocupada': 'occupied',
    'Mantenimiento': 'maintenance',
    'Limpieza': 'cleaning'
  };

  const handleStatusClick = (status: string) => {
    const apiStatus = status === 'Todos' ? 'Todos' : statusMap[status] || status;
    setStatusFilter(apiStatus);
  };

  const getDisplayStatus = (apiStatus: string) => {
    if (apiStatus === 'Todos') return 'Todos';
    const entry = Object.entries(statusMap).find(([, value]) => value === apiStatus);
    return entry ? entry[0] : apiStatus;
  };

  return (
    <Box sx={{ mb: 3 }}>
      {/* Status Filters */}
      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
        {statusFilters.map((status) => {
          const apiStatus = status === 'Todos' ? 'Todos' : statusMap[status] || status;
          const isActive = statusFilter === apiStatus;
          
          return (
            <Chip
              key={status}
              label={status}
              onClick={() => handleStatusClick(status)}
              variant={isActive ? 'filled' : 'outlined'}
              sx={{
                backgroundColor: isActive ? '#2196f3' : 'transparent',
                color: isActive ? 'white' : '#2196f3',
                borderColor: '#2196f3',
                '&:hover': {
                  backgroundColor: isActive ? '#1976d2' : '#e3f2fd'
                }
              }}
            />
          );
        })}
      </Box>

      {/* Secondary Filters Row */}
      <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Floor Filter */}
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Piso</InputLabel>
          <Select
            value={floorFilter || ''}
            onChange={(e) => setFloorFilter(e.target.value ? Number(e.target.value) : null)}
            label="Piso"
          >
            <MenuItem value="">Todos los pisos</MenuItem>
            {availableFloors.map((floor) => (
              <MenuItem key={floor} value={floor}>
                Piso {floor}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Type Filter */}
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Tipo de Habitación</InputLabel>
          <Select
            value={typeFilter || ''}
            onChange={(e) => setTypeFilter(e.target.value ? Number(e.target.value) : null)}
            label="Tipo de Habitación"
          >
            <MenuItem value="">Todos los tipos</MenuItem>
            {roomTypes.map((roomType) => (
              <MenuItem key={roomType.room_type_id} value={roomType.room_type_id}>
                {roomType.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        placeholder="Buscar por número de habitación o ID"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#2196f3' }} />
            </InputAdornment>
          ),
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#2196f3',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#2196f3',
            },
          },
        }}
      />
    </Box>
  );
};

export default RoomsFilters;
