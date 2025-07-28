'use client';

import React, { useState } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography
} from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { 
  useUpdateRoomMutation, 
  useDeleteRoomMutation 
} from '@/store/store';
import { formatRoomStatus, getRoomStatusColor } from '@/utils/hotelLogic';
import RoomViewModal from '@/components/Room/RoomViewModal';
import RoomFormModal from '@/components/Room/RoomFormModal';

interface Room {
  room_id: string;
  room_type_id: number;
  room_number: string;
  floor: number;
  status: 'available' | 'occupied' | 'maintenance' | 'cleaning';
  created_at: string;
  room_type?: {
    name: string;
    description?: string;
    base_price: number;
  };
}

interface RoomsTableProps {
  rooms: any[];
  roomTypesMap?: any;
}

const RoomsTable: React.FC<RoomsTableProps> = ({ rooms, roomTypesMap = {} }) => {
  const [updateRoom] = useUpdateRoomMutation();
  const [deleteRoom] = useDeleteRoomMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  
  // Estados para modales
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');

  const handleDeleteClick = (roomId: string) => {
    setSelectedRoomId(roomId);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteRoom(selectedRoomId).unwrap();
      console.log('Habitación eliminada correctamente');
      setDeleteDialogOpen(false);
    } catch (error) {
      console.error('Error al eliminar habitación:', error);
    }
  };

  // Nuevos handlers para modales
  const handleViewClick = (room: any) => {
    setSelectedRoom(room);
    setViewModalOpen(true);
  };

  const handleEditClick = (room: any) => {
    setSelectedRoom(room);
    setFormMode('edit');
    setFormModalOpen(true);
  };

  const handleStatusChange = async (roomId: string, newStatus: string) => {
    try {
      await updateRoom({
        id: roomId,
        room: { status: newStatus as any }
      }).unwrap();
      console.log('Estado actualizado correctamente');
    } catch (error) {
      console.error('Error al actualizar estado:', error);
    }
  };

  return (
    <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#e3f2fd' }}>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Número de Habitación
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Tipo
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Piso
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                Estado
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }} align="center">
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rooms.map((room, index) => (
              <TableRow
                key={room.room_id}
                sx={{
                  backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                  '&:hover': {
                    backgroundColor: '#e3f2fd'
                  }
                }}
              >
                <TableCell sx={{ fontFamily: 'monospace', color: '#1976d2', fontWeight: 'bold' }}>
                  {room.room_number}
                </TableCell>
                <TableCell sx={{ color: '#333' }}>
                  {(() => {
                    const roomType = roomTypesMap[room.room_type_id];
                    return roomType ? roomType.name : 'N/A';
                  })()}
                </TableCell>
                <TableCell sx={{ color: '#666' }}>
                  Piso {room.floor}
                </TableCell>
                <TableCell>
                  <Chip
                    label={formatRoomStatus(room.status)}
                    size="small"
                    sx={getRoomStatusColor(room.status)}
                  />
                </TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<VisibilityIcon />}
                      sx={{
                        color: '#2196f3',
                        borderColor: '#2196f3',
                        '&:hover': {
                          backgroundColor: '#e3f2fd',
                          borderColor: '#1976d2'
                        }
                      }}
                      onClick={() => handleViewClick(room)}
                    >
                      Ver
                    </Button>
                    {room.status !== 'maintenance' && room.status !== 'cleaning' && (
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<BuildIcon />}
                        sx={{
                          color: '#ff9800',
                          borderColor: '#ff9800',
                          '&:hover': {
                            backgroundColor: '#fff3e0',
                            borderColor: '#f57c00'
                          }
                        }}
                        onClick={() => handleStatusChange(room.room_id, 'maintenance')}
                      >
                        Mantenimiento
                      </Button>
                    )}
                    {room.status !== 'maintenance' && room.status !== 'cleaning' && (
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<CleaningServicesIcon />}
                        sx={{
                          color: '#9c27b0',
                          borderColor: '#9c27b0',
                          '&:hover': {
                            backgroundColor: '#f3e5f5',
                            borderColor: '#7b1fa2'
                          }
                        }}
                        onClick={() => handleStatusChange(room.room_id, 'cleaning')}
                      >
                        Limpieza
                      </Button>
                    )}
                    {(room.status === 'maintenance' || room.status === 'cleaning') && (
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          color: '#4caf50',
                          borderColor: '#4caf50',
                          '&:hover': {
                            backgroundColor: '#e8f5e8',
                            borderColor: '#388e3c'
                          }
                        }}
                        onClick={() => handleStatusChange(room.room_id, 'available')}
                      >
                        Disponible
                      </Button>
                    )}
                    <IconButton
                      size="small"
                      sx={{
                        color: '#ff9800',
                        '&:hover': {
                          backgroundColor: '#fff3e0'
                        }
                      }}
                      onClick={() => handleEditClick(room)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      sx={{
                        color: '#d32f2f',
                        '&:hover': {
                          backgroundColor: '#ffebee'
                        }
                      }}
                      onClick={() => handleDeleteClick(room.room_id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog para confirmar eliminación */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que deseas eliminar esta habitación? Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancelar</Button>
          <Button onClick={handleConfirmDelete} color="error" variant="contained">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal de visualización */}
      <RoomViewModal
        open={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        room={selectedRoom}
      />

      {/* Modal de formulario (crear/editar) */}
      <RoomFormModal
        open={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        room={selectedRoom}
        mode={formMode}
      />
    </Paper>
  );
};

export default RoomsTable;
