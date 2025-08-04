'use client';

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Fade,
  Alert
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Clear as ClearIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import { useGetAllGuestsQuery } from '@/store/api/adminApi';
import GuestsTable from './GuestsTable';
import GuestModal from './GuestModal';

interface Guest {
  guest_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birthdate?: string;
  address?: string;
  created_at: string;
}

function GuestsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  const [filteredGuests, setFilteredGuests] = useState<Guest[]>([]);

  interface GuestsApiResponse {
    guests: Guest[];
    [key: string]: any;
  }

  const { 
    data: guestsResponse, 
    isLoading, 
    error, 
    refetch 
  } = useGetAllGuestsQuery(undefined, {
    selectFromResult: ({ data, ...rest }) => ({
      data: data as GuestsApiResponse | Guest[] | undefined,
      ...rest
    })
  });

  const guests = React.useMemo(() => {
    if (!guestsResponse) return [];
    return Array.isArray(guestsResponse) ? guestsResponse : guestsResponse.guests || [];
  }, [guestsResponse]);

  // Filter guests based on search term
  React.useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredGuests(guests);
    } else {
      const filtered = guests.filter((guest: Guest) =>
        guest.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        guest.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        guest.phone.includes(searchTerm)
      );
      setFilteredGuests(filtered);
    }
  }, [guests, searchTerm]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  const handleAddGuest = () => {
    setSelectedGuest(null);
    setIsModalOpen(true);
  };

  const handleEditGuest = (guest: Guest) => {
    setSelectedGuest(guest);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedGuest(null);
  };

  const handleGuestSaved = () => {
    refetch();
    handleCloseModal();
  };

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Error al cargar los huéspedes. Por favor, intenta de nuevo.
      </Alert>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h4" component="h1" fontWeight="bold">
            Gestión de Huéspedes
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddGuest}
            sx={{
              backgroundColor: '#2196f3',
              '&:hover': {
                backgroundColor: '#1976d2'
              }
            }}
          >
            Nuevo Huésped
          </Button>
        </Box>

        {/* Search and Actions */}
        <Box display="flex" gap={2} alignItems="center">
          <TextField
            placeholder="Buscar por nombre, email o teléfono..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={handleSearchChange}
            sx={{ flexGrow: 1, maxWidth: 400 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
              endAdornment: searchTerm && (
                <InputAdornment position="end">
                  <IconButton onClick={handleClearSearch} size="small">
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={() => refetch()}
            disabled={isLoading}
          >
            Actualizar
          </Button>
        </Box>

        {/* Results Count */}
        <Box mt={2}>
          <Typography variant="body2" color="text.secondary">
            {searchTerm ? (
              <>Mostrando {filteredGuests.length} de {guests.length} huéspedes</>
            ) : (
              <>Total: {guests.length} huéspedes</>
            )}
          </Typography>
        </Box>
      </Paper>

      {/* Guests Table */}
      <Fade in={true}>
        <Paper elevation={2}>
          <GuestsTable
            guests={filteredGuests}
            isLoading={isLoading}
            onEditGuest={handleEditGuest}
            onRefresh={refetch}
          />
        </Paper>
      </Fade>

      {/* Guest Modal */}
      <GuestModal
        open={isModalOpen}
        guest={selectedGuest}
        onClose={handleCloseModal}
        onSave={handleGuestSaved}
      />
    </Box>
  );
}

export default GuestsManagement;
