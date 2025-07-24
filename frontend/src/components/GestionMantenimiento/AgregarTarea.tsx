'use client'
import { Box, TextField, Button, Paper } from '@mui/material';
import { Add } from '@mui/icons-material';
import { useState } from 'react';

interface AgregarTareaProps {
  onAgregarTarea: (descripcion: string) => void;
}

export default function AgregarTarea({ onAgregarTarea }: AgregarTareaProps) {
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const handleAgregar = () => {
    if (nuevaTarea.trim()) {
      onAgregarTarea(nuevaTarea.trim());
      setNuevaTarea('');
      setMostrarFormulario(false);
    }
  };

  const handleCancelar = () => {
    setNuevaTarea('');
    setMostrarFormulario(false);
  };

  if (!mostrarFormulario) {
    return (
      <Button
        variant="contained"
        size="large"
        onClick={() => setMostrarFormulario(true)}
        startIcon={<Add />}
        sx={{
          backgroundColor: '#1976d2',
          px: 3,
          py: 1.2,
          fontSize: '16px',
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: '25px',
          boxShadow: '0 4px 16px rgba(25, 118, 210, 0.3)',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: '#1565c0',
            boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)',
            transform: 'translateY(-2px)'
          }
        }}
      >
        Agendar mantenimiento
      </Button>
    );
  }

  return (
    <Paper
      elevation={4}
      sx={{
        padding: 3,
        borderRadius: '16px',
        border: '2px solid #1976d2',
        backgroundColor: 'white'
      }}
    >
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Describe la tarea de mantenimiento..."
          variant="outlined"
          fullWidth
          autoFocus
          size="small"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px'
            }
          }}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleAgregar();
            }
            if (e.key === 'Escape') {
              handleCancelar();
            }
          }}
        />
        <Button
          variant="contained"
          onClick={handleAgregar}
          disabled={!nuevaTarea.trim()}
          sx={{
            backgroundColor: '#4caf50',
            minWidth: '100px',
            borderRadius: '12px',
            '&:hover': {
              backgroundColor: '#45a049'
            }
          }}
        >
          Agregar
        </Button>
        <Button
          variant="outlined"
          onClick={handleCancelar}
          sx={{
            minWidth: '100px',
            borderRadius: '12px',
            borderColor: '#f44336',
            color: '#f44336',
            '&:hover': {
              borderColor: '#da190b',
              backgroundColor: 'rgba(244, 67, 54, 0.1)'
            }
          }}
        >
          Cancelar
        </Button>
      </Box>
    </Paper>
  );
}
