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
  IconButton,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import RoomTypeViewModal from '@/components/RoomTypes/RoomTypeViewModal';
import RoomTypeFormModal from '@/components/RoomTypes/RoomTypeFormModal';
import { useDeleteRoomTypeMutation } from '@/store/store';

interface RoomTypesTableProps {
  roomTypes: any[];
}

const RoomTypesTable: React.FC<RoomTypesTableProps> = ({ roomTypes }) => {
  const [deleteRoomType] = useDeleteRoomTypeMutation();
  
  // Estados para modales
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedRoomType, setSelectedRoomType] = useState<any>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');

  // Handlers para modales
  const handleViewClick = (roomType: any) => {
    setSelectedRoomType(roomType);
    setViewModalOpen(true);
  };

  const handleEditClick = (roomType: any) => {
    setSelectedRoomType(roomType);
    setFormMode('edit');
    setFormModalOpen(true);
  };

  const handleDeleteClick = (roomType: any) => {
    setSelectedRoomType(roomType);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedRoomType) {
      try {
        await deleteRoomType(selectedRoomType.room_type_id).unwrap();
        setDeleteModalOpen(false);
        setSelectedRoomType(null);
      } catch (error) {
        console.error('Error al eliminar tipo de habitación:', error);
        // Aquí podrías mostrar un mensaje de error
      }
    }
  };

  const formatPrice = (price: number) => {
    if (price === null || price === undefined || isNaN(price)) {
      return '$0.00';
    }
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  return (
    <>
      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell sx={{ fontWeight: 'bold', color: '#333' }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#333' }}>Nombre</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#333' }}>Descripción</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#333' }}>Capacidad</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#333' }}>Precio Base</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#333' }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.isArray(roomTypes) && roomTypes.length > 0 ? (
              roomTypes.map((roomType, index) => (
                <TableRow 
                  key={roomType?.room_type_id || Math.random()} 
                  sx={{ 
                    backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                    '&:hover': {
                      backgroundColor: '#e3f2fd'
                    }
                  }}
                >
                  <TableCell sx={{ fontFamily: 'monospace', color: '#1976d2', fontWeight: 'bold' }}>
                    #{roomType?.room_type_id || 'N/A'}
                  </TableCell>
                  <TableCell sx={{ color: '#333', fontWeight: 'medium' }}>
                    {roomType?.name || 'Sin nombre'}
                  </TableCell>
                  <TableCell sx={{ color: '#666' }}>
                    {roomType?.description || 'Sin descripción'}
                  </TableCell>
                  <TableCell sx={{ color: '#333' }}>
                    {roomType?.capacity || 0} personas
                  </TableCell>
                  <TableCell sx={{ color: '#333', fontWeight: 'medium' }}>
                    {formatPrice(parseFloat(roomType?.base_price) || 0)}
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
                        onClick={() => handleViewClick(roomType)}
                      >
                        Ver
                      </Button>
                      <IconButton
                        size="small"
                        sx={{
                          color: '#ff9800',
                          '&:hover': {
                            backgroundColor: '#fff3e0'
                          }
                        }}
                        onClick={() => handleEditClick(roomType)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        sx={{
                          color: '#f44336',
                          '&:hover': {
                            backgroundColor: '#ffebee'
                          }
                        }}
                        onClick={() => handleDeleteClick(roomType)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    No hay tipos de habitación disponibles
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>      {/* Modal de visualización */}
      <RoomTypeViewModal
        open={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        roomType={selectedRoomType}
      />

      {/* Modal de formulario */}
      <RoomTypeFormModal
        open={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        mode={formMode}
        roomType={selectedRoomType}
      />

      {/* Modal de confirmación de eliminación */}
      <Dialog open={deleteModalOpen} onClose={() => setDeleteModalOpen(false)}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que deseas eliminar el tipo de habitación "{selectedRoomType?.name}"?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteModalOpen(false)}>
            Cancelar
          </Button>
          <Button 
            onClick={handleConfirmDelete} 
            color="error" 
            variant="contained"
          >
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default RoomTypesTable;
