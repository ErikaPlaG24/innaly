'use client';

import React from 'react';
import { Box, Chip, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface BookingsFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  filter: string;
  setFilter: (value: string) => void;
}

const BookingsFilters: React.FC<BookingsFiltersProps> = ({
  search,
  setSearch,
  filter,
  setFilter
}) => {
  const statusFilters = ['Todos', 'Pendiente', 'Confirmada', 'Cancelada', 'Completada', 'No se presentó'];

  return (
    <Box sx={{ mb: 3 }}>
      {/* Status Filters */}
      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
        {statusFilters.map((status) => (
          <Chip
            key={status}
            label={status}
            onClick={() => setFilter(status)}
            variant={filter === status ? 'filled' : 'outlined'}
            sx={{
              backgroundColor: filter === status ? '#2196f3' : 'transparent',
              color: filter === status ? 'white' : '#2196f3',
              borderColor: '#2196f3',
              '&:hover': {
                backgroundColor: filter === status ? '#1976d2' : '#e3f2fd'
              }
            }}
          />
        ))}
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        placeholder="Buscar por huésped o ID"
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

export default BookingsFilters;
