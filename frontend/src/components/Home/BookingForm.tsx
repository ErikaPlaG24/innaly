'use client'
import { TextField, MenuItem, Button, Paper, Typography } from '@mui/material';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGetAllRoomTypesQuery } from '@/store/store';

export default function BookingForm() {
  const router = useRouter();
  const { data: roomTypesData, isLoading: roomTypesLoading } = useGetAllRoomTypesQuery();
  
  const [searchParams, setSearchParams] = useState({
    checkIn: '',
    checkOut: '',
    adults: 2,
    children: 0,
    roomType: ''
  });

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParams(prev => ({
      ...prev,
      [field]: field === 'adults' || field === 'children' ? parseInt(e.target.value) || 0 : e.target.value
    }));
  };

  const handleSearch = () => {
    // Crear parámetros de búsqueda para la URL
    const urlParams = new URLSearchParams();
    
    if (searchParams.checkIn) urlParams.set('checkIn', searchParams.checkIn);
    if (searchParams.checkOut) urlParams.set('checkOut', searchParams.checkOut);
    
    // Combinar adultos y niños en guests
    const totalGuests = searchParams.adults + searchParams.children;
    if (totalGuests > 0) urlParams.set('guests', totalGuests.toString());
    
    if (searchParams.roomType) urlParams.set('roomType', searchParams.roomType);

    // Navegar a la página de habitaciones con los filtros
    router.push(`/customer/rooms?${urlParams.toString()}`);
  };
  return (
    <section className="px-4 mt-40 relative z-30 mb-8">
      <div className="max-w-6xl mx-auto">
        <Paper 
          elevation={8}
          sx={{ 
            p: 3,
            borderRadius: '12px',
            backgroundColor: 'white'
          }}
        >
          <Typography 
            variant="h4" 
            component="h2" 
            className="text-center mb-6 font-bold text-gray-800"
          >
            Reserva tu habitación
          </Typography>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <TextField 
              label="Fecha de entrada" 
              type="date" 
              value={searchParams.checkIn}
              onChange={handleInputChange('checkIn')}
              InputLabelProps={{ shrink: true }} 
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}
            />
            <TextField 
              label="Fecha de salida" 
              type="date" 
              value={searchParams.checkOut}
              onChange={handleInputChange('checkOut')}
              InputLabelProps={{ shrink: true }} 
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}
            />
            <TextField 
              label="Adultos" 
              type="number" 
              value={searchParams.adults}
              onChange={handleInputChange('adults')}
              inputProps={{ min: 1, max: 10 }}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}
            />
            <TextField 
              label="Niños" 
              type="number" 
              value={searchParams.children}
              onChange={handleInputChange('children')}
              inputProps={{ min: 0, max: 10 }}
              fullWidth
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}
            />
            <TextField 
              label="Tipo de habitación" 
              select 
              value={searchParams.roomType}
              onChange={handleInputChange('roomType')}
              fullWidth
              variant="outlined"
              disabled={roomTypesLoading}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}
            >
              <MenuItem value="">Todos los tipos</MenuItem>
              {roomTypesData?.room_types?.map((roomType: any) => (
                <MenuItem key={roomType.room_type_id} value={roomType.room_type_id.toString()}>
                  {roomType.name} - ${roomType.base_price}
                </MenuItem>
              ))}
            </TextField>
          </div>
          
          <div className="flex justify-center mt-6">
            <Button 
              variant="contained" 
              size="large"
              onClick={handleSearch}
              sx={{ 
                backgroundColor: '#1976d2',
                px: 6,
                py: 1.5,
                fontSize: '16px',
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: '8px',
                '&:hover': {
                  backgroundColor: '#1565c0'
                }
              }}
            >
              Buscar habitaciones
            </Button>
          </div>
        </Paper>
      </div>
    </section>
  );
}
