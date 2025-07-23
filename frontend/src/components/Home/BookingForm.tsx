'use client'
import { TextField, MenuItem, Button, Paper, Typography } from '@mui/material';

export default function BookingForm() {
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
              defaultValue={2} 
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
              defaultValue={0} 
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
              fullWidth
              defaultValue="estandar"
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}
            >
              <MenuItem value="estandar">Habitación estándar</MenuItem>
              <MenuItem value="deluxe">Habitación deluxe</MenuItem>
              <MenuItem value="suite">Suite</MenuItem>
            </TextField>
          </div>
          
          <div className="flex justify-center mt-6">
            <Button 
              variant="contained" 
              size="large"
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
