'use client'
import { Box, Typography, Button, TextField, IconButton, Chip, Paper } from '@mui/material';
import { Add, Edit, Delete, Save, Close } from '@mui/icons-material';
import { useState } from 'react';

export interface EstadoTarea {
  id: string;
  nombre: string;
  color: string;
  icono: string;
}

interface GestionEstadosProps {
  estados: EstadoTarea[];
  onActualizarEstados: (nuevosEstados: EstadoTarea[]) => void;
}

const coloresDisponibles = [
  '#4caf50', '#f44336', '#ff9800', '#2196f3', '#9c27b0', 
  '#607d8b', '#795548', '#e91e63', '#3f51b5', '#009688'
];

const iconosDisponibles = ['✓', '✗', '⏳', '⚠️', '🔧', '📋', '🔄', '⭐', '🔍', '📅'];

export default function GestionEstados({ estados, onActualizarEstados }: GestionEstadosProps) {
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [nuevoEstado, setNuevoEstado] = useState({ nombre: '', color: '#4caf50', icono: '✓' });
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [estadoEditando, setEstadoEditando] = useState<EstadoTarea | null>(null);

  const agregarEstado = () => {
    if (nuevoEstado.nombre.trim()) {
      const id = Date.now().toString();
      const estado: EstadoTarea = {
        id,
        nombre: nuevoEstado.nombre.trim(),
        color: nuevoEstado.color,
        icono: nuevoEstado.icono
      };
      onActualizarEstados([...estados, estado]);
      setNuevoEstado({ nombre: '', color: '#4caf50', icono: '✓' });
      setMostrarFormulario(false);
    }
  };

  const iniciarEdicion = (estado: EstadoTarea) => {
    setEditandoId(estado.id);
    setEstadoEditando({ ...estado });
  };

  const guardarEdicion = () => {
    if (estadoEditando && editandoId) {
      const nuevosEstados = estados.map(estado => 
        estado.id === editandoId ? estadoEditando : estado
      );
      onActualizarEstados(nuevosEstados);
      setEditandoId(null);
      setEstadoEditando(null);
    }
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setEstadoEditando(null);
  };

  const eliminarEstado = (id: string) => {
    // No permitir eliminar si solo quedan 2 estados
    if (estados.length <= 2) {
      alert('Debe mantener al menos 2 estados');
      return;
    }
    const nuevosEstados = estados.filter(estado => estado.id !== id);
    onActualizarEstados(nuevosEstados);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 600, color: '#333' }}>
          Gestión de Estados
        </Typography>
        <Button
          variant="contained"
          size="small"
          startIcon={<Add />}
          onClick={() => setMostrarFormulario(true)}
          sx={{
            backgroundColor: '#1976d2',
            borderRadius: '20px',
            textTransform: 'none'
          }}
        >
          Nuevo Estado
        </Button>
      </Box>

      {/* Formulario para nuevo estado */}
      {mostrarFormulario && (
        <Paper elevation={2} sx={{ padding: 3, borderRadius: '12px', backgroundColor: '#f8f9fa' }}>
          <Typography variant="subtitle1" sx={{ marginBottom: 2, fontWeight: 600 }}>
            Agregar Nuevo Estado
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Nombre del estado"
              value={nuevoEstado.nombre}
              onChange={(e) => setNuevoEstado({ ...nuevoEstado, nombre: e.target.value })}
              size="small"
              fullWidth
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" sx={{ marginBottom: 1 }}>Color:</Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {coloresDisponibles.map(color => (
                    <Box
                      key={color}
                      onClick={() => setNuevoEstado({ ...nuevoEstado, color })}
                      sx={{
                        width: 24,
                        height: 24,
                        backgroundColor: color,
                        borderRadius: '50%',
                        cursor: 'pointer',
                        border: nuevoEstado.color === color ? '3px solid #333' : '1px solid #ccc'
                      }}
                    />
                  ))}
                </Box>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" sx={{ marginBottom: 1 }}>Icono:</Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {iconosDisponibles.map(icono => (
                    <Box
                      key={icono}
                      onClick={() => setNuevoEstado({ ...nuevoEstado, icono })}
                      sx={{
                        width: 32,
                        height: 32,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: nuevoEstado.icono === icono ? '2px solid #333' : '1px solid #ccc',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '16px'
                      }}
                    >
                      {icono}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                onClick={() => setMostrarFormulario(false)}
                sx={{ borderRadius: '20px', textTransform: 'none' }}
              >
                Cancelar
              </Button>
              <Button
                variant="contained"
                onClick={agregarEstado}
                disabled={!nuevoEstado.nombre.trim()}
                sx={{ backgroundColor: '#4caf50', borderRadius: '20px', textTransform: 'none' }}
              >
                Agregar
              </Button>
            </Box>
          </Box>
        </Paper>
      )}

      {/* Lista de estados existentes */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {estados.map((estado) => (
          <Paper
            key={estado.id}
            elevation={1}
            sx={{
              padding: 2,
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}
          >
            {editandoId === estado.id && estadoEditando ? (
              <>
                <Chip
                  label={estadoEditando.icono}
                  sx={{
                    backgroundColor: estadoEditando.color,
                    color: 'white',
                    fontWeight: 'bold',
                    minWidth: 40
                  }}
                />
                <TextField
                  value={estadoEditando.nombre}
                  onChange={(e) => setEstadoEditando({ ...estadoEditando, nombre: e.target.value })}
                  size="small"
                  sx={{ flex: 1 }}
                />
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {coloresDisponibles.slice(0, 5).map(color => (
                    <Box
                      key={color}
                      onClick={() => setEstadoEditando({ ...estadoEditando, color })}
                      sx={{
                        width: 20,
                        height: 20,
                        backgroundColor: color,
                        borderRadius: '50%',
                        cursor: 'pointer',
                        border: estadoEditando.color === color ? '2px solid #333' : '1px solid #ccc'
                      }}
                    />
                  ))}
                </Box>
                <IconButton onClick={guardarEdicion} size="small" sx={{ color: '#4caf50' }}>
                  <Save />
                </IconButton>
                <IconButton onClick={cancelarEdicion} size="small" sx={{ color: '#f44336' }}>
                  <Close />
                </IconButton>
              </>
            ) : (
              <>
                <Chip
                  label={estado.icono}
                  sx={{
                    backgroundColor: estado.color,
                    color: 'white',
                    fontWeight: 'bold',
                    minWidth: 40
                  }}
                />
                <Typography sx={{ flex: 1, fontWeight: 500 }}>
                  {estado.nombre}
                </Typography>
                <IconButton
                  onClick={() => iniciarEdicion(estado)}
                  size="small"
                  sx={{ color: '#666' }}
                >
                  <Edit />
                </IconButton>
                <IconButton
                  onClick={() => eliminarEstado(estado.id)}
                  size="small"
                  sx={{ color: '#666' }}
                  disabled={estados.length <= 2}
                >
                  <Delete />
                </IconButton>
              </>
            )}
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
