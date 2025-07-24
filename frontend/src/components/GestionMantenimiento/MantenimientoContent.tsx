'use client'
import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  Stack
} from '@mui/material';
import {
  Add as AddIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Edit as EditIcon,
  Delete as DeleteIcon
} from '@mui/icons-material';

interface Tarea {
  id: number;
  descripcion: string;
  estado: 'completada' | 'pendiente' | 'en-progreso';
}

export default function MantenimientoContent() {
  const [tareas, setTareas] = useState<Tarea[]>([
    {
      id: 1,
      descripcion: 'Revisar sistema de calefacción',
      estado: 'completada'
    },
    {
      id: 2,
      descripcion: 'Reparación de fuga del baño',
      estado: 'pendiente'
    },
    {
      id: 3,
      descripcion: 'Revisar sistema de calefacción',
      estado: 'completada'
    }
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [editingTask, setEditingTask] = useState<Tarea | null>(null);

  const handleAgregarTarea = () => {
    if (nuevaTarea.trim()) {
      const tarea: Tarea = {
        id: Math.max(...tareas.map(t => t.id), 0) + 1,
        descripcion: nuevaTarea,
        estado: 'pendiente'
      };
      setTareas([...tareas, tarea]);
      setNuevaTarea('');
      setOpenDialog(false);
    }
  };

  const handleEditarTarea = (tarea: Tarea) => {
    setEditingTask(tarea);
    setNuevaTarea(tarea.descripcion);
    setOpenDialog(true);
  };

  const handleGuardarEdicion = () => {
    if (editingTask && nuevaTarea.trim()) {
      setTareas(tareas.map(t => 
        t.id === editingTask.id 
          ? { ...t, descripcion: nuevaTarea }
          : t
      ));
      setEditingTask(null);
      setNuevaTarea('');
      setOpenDialog(false);
    }
  };

  const handleEliminarTarea = (id: number) => {
    setTareas(tareas.filter(t => t.id !== id));
  };

  const toggleEstadoTarea = (id: number) => {
    setTareas(tareas.map(t => 
      t.id === id 
        ? { ...t, estado: t.estado === 'completada' ? 'pendiente' : 'completada' }
        : t
    ));
  };

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case 'completada':
        return <CheckIcon sx={{ color: '#4caf50', fontSize: 20 }} />;
      case 'pendiente':
        return <CancelIcon sx={{ color: '#f44336', fontSize: 20 }} />;
      default:
        return <CancelIcon sx={{ color: '#ff9800', fontSize: 20 }} />;
    }
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'completada':
        return '#4caf50';
      case 'pendiente':
        return '#f44336';
      default:
        return '#ff9800';
    }
  };

  return (
    <Box>
      {/* Header con botón Agendar */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: 4 
      }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 'bold', 
            color: '#333',
            fontSize: '32px'
          }}
        >
          Gestión de mantenimiento
        </Typography>
        
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setEditingTask(null);
            setNuevaTarea('');
            setOpenDialog(true);
          }}
          sx={{
            backgroundColor: '#2196f3',
            borderRadius: '8px',
            textTransform: 'none',
            fontSize: '14px',
            padding: '8px 16px',
            '&:hover': {
              backgroundColor: '#1976d2'
            }
          }}
        >
          Agendar mantenimiento
        </Button>
      </Box>

      {/* Lista de tareas */}
      <Typography 
        variant="h6" 
        sx={{ 
          fontWeight: 600, 
          color: '#333',
          marginBottom: 3,
          fontSize: '18px'
        }}
      >
        Lista de tareas
      </Typography>

      <Stack spacing={2}>
        {tareas.map((tarea) => (
          <Box
            key={tarea.id}
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'white',
              border: '2px solid #333',
              borderRadius: '25px',
              padding: '12px 20px',
              minHeight: '50px'
            }}
          >
            {/* Texto de la tarea */}
            <Typography
              sx={{
                flex: 1,
                fontSize: '16px',
                color: '#666',
                fontWeight: 500
              }}
            >
              {tarea.descripcion}
            </Typography>

            {/* Iconos de acción */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {/* Icono de estado */}
              <IconButton
                onClick={() => toggleEstadoTarea(tarea.id)}
                sx={{ padding: '4px' }}
              >
                {getEstadoIcon(tarea.estado)}
              </IconButton>

              {/* Icono de editar */}
              <IconButton
                sx={{ padding: '4px' }}
                onClick={() => handleEditarTarea(tarea)}
              >
                <EditIcon sx={{ color: '#2196f3', fontSize: 20 }} />
              </IconButton>
            </Box>
          </Box>
        ))}
      </Stack>

      {/* Dialog para agregar/editar tarea */}
      <Dialog 
        open={openDialog} 
        onClose={() => {
          setOpenDialog(false);
          setEditingTask(null);
          setNuevaTarea('');
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {editingTask ? 'Editar tarea' : 'Agendar nuevo mantenimiento'}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Descripción de la tarea"
            fullWidth
            variant="outlined"
            value={nuevaTarea}
            onChange={(e) => setNuevaTarea(e.target.value)}
            sx={{ marginTop: 2 }}
          />
        </DialogContent>
        <DialogActions sx={{ padding: '16px 24px' }}>
          <Button 
            onClick={() => {
              setOpenDialog(false);
              setEditingTask(null);
              setNuevaTarea('');
            }}
            color="inherit"
          >
            Cancelar
          </Button>
          <Button 
            onClick={editingTask ? handleGuardarEdicion : handleAgregarTarea}
            variant="contained"
            sx={{
              backgroundColor: '#2196f3',
              '&:hover': {
                backgroundColor: '#1976d2'
              }
            }}
          >
            {editingTask ? 'Guardar' : 'Agendar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
