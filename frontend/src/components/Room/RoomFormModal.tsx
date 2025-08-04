'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
  Typography,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  useCreateRoomMutation,
  useUpdateRoomMutation,
  useGetAllRoomTypesQuery,
  useGetRoomImagesQuery,
  useUploadRoomImageMutation,
  useDeleteRoomImageMutation
} from '@/store/store';

interface RoomFormModalProps {
  open: boolean;
  onClose: () => void;
  room?: any;
  mode: 'create' | 'edit';
}

const RoomFormModal: React.FC<RoomFormModalProps> = ({
  open,
  onClose,
  room,
  mode
}) => {
  const [createRoom, { isLoading: isCreating }] = useCreateRoomMutation();
  const [updateRoom, { isLoading: isUpdating }] = useUpdateRoomMutation();
  const { data: roomTypesData } = useGetAllRoomTypesQuery();

  const [formData, setFormData] = useState({
    room_number: '',
    floor: 1,
    room_type_id: '',
    status: 'available'
  });

  const [error, setError] = useState('');
  const [roomImages, setRoomImages] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);

  // Queries y mutations para imágenes
  const { data: imagesData, refetch: refetchImages } = useGetRoomImagesQuery(
    room?.room_id?.toString() || '', 
    { skip: !room?.room_id }
  );
  const [uploadRoomImage] = useUploadRoomImageMutation();
  const [deleteRoomImage] = useDeleteRoomImageMutation();

  // Cargar imágenes cuando cambie la habitación
  useEffect(() => {
    if (imagesData) {
      setRoomImages(imagesData);
    } else {
      setRoomImages([]);
    }
  }, [imagesData]);

  // Initialize form when mode or room changes
  useEffect(() => {
    if (mode === 'edit' && room) {
      setFormData({
        room_number: room.room_number || '',
        floor: room.floor || 1,
        room_type_id: room.room_type_id || '',
        status: room.status || 'available'
      });
    } else {
      // Reset form for creation
      setFormData({
        room_number: '',
        floor: 1,
        room_type_id: '',
        status: 'available'
      });
    }
    setError('');
  }, [mode, room, open]);

  const handleSubmit = async () => {
    try {
      setError('');
      
      if (!formData.room_number || !formData.room_type_id) {
        setError('Por favor complete todos los campos obligatorios');
        return;
      }

      if (mode === 'create') {
        const submitData = {
          room_type_id: parseInt(formData.room_type_id),
          room_number: formData.room_number.trim(),
          floor: parseInt(formData.floor.toString()),
          status: formData.status
        };
        await createRoom(submitData).unwrap();
        console.log('Habitación creada exitosamente');
      } else {
        const submitData = {
          room_type_id: parseInt(formData.room_type_id),
          room_number: formData.room_number.trim(),
          floor: parseInt(formData.floor.toString()),
          status: formData.status
        };
        await updateRoom({ id: room.room_id, room: submitData }).unwrap();
        console.log('Habitación actualizada exitosamente');
      }
      
      onClose();
    } catch (error: any) {
      console.error('Error al guardar habitación:', error);
      if (error?.data?.detail?.includes('already exists')) {
        setError('Ya existe una habitación con este número');
      } else {
        setError('Error al guardar la habitación. Por favor intente nuevamente.');
      }
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Subir imagen
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!room || !room.room_id || !e.target.files?.length) return;
    
    const file = e.target.files[0];
    
    // Validaciones
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    
    if (file.size > maxSize) {
      setError('El archivo es demasiado grande. Máximo 5MB.');
      e.target.value = '';
      return;
    }
    
    if (!allowedTypes.includes(file.type)) {
      setError('Formato de archivo no soportado. Use JPG, PNG o GIF.');
      e.target.value = '';
      return;
    }
    
    setUploading(true);
    setError(''); // Limpiar errores previos
    
    try {
      await uploadRoomImage({ 
        roomId: room.room_id.toString(), 
        file 
      }).unwrap();
      refetchImages(); // Refrescar la lista de imágenes
      e.target.value = ''; // Limpiar el input
    } catch (err: any) {
      console.error('Error al subir imagen:', err);
      setError(err?.data?.message || 'Error al subir la imagen');
    } finally {
      setUploading(false);
    }
  };

  // Eliminar imagen
  const handleDeleteImage = async (fileId: string) => {
    if (!room || !room.room_id) return;
    
    setUploading(true);
    try {
      await deleteRoomImage({ 
        roomId: room.room_id.toString(), 
        fileId 
      }).unwrap();
      refetchImages(); // Refrescar la lista de imágenes
    } catch (err: any) {
      console.error('Error al eliminar imagen:', err);
      setError('Error al eliminar la imagen');
    } finally {
      setUploading(false);
    }
  };

  const roomTypesArray = roomTypesData?.room_types || [];

  const statusOptions = [
    { value: 'available', label: 'Disponible' },
    { value: 'occupied', label: 'Ocupada' },
    { value: 'maintenance', label: 'Mantenimiento' },
    { value: 'cleaning', label: 'Limpieza' }
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle 
        sx={{ 
          backgroundColor: '#2196f3', 
          color: 'white',
          fontWeight: 'bold'
        }}
      >
        {mode === 'create' ? 'Crear Nueva Habitación' : 'Editar Habitación'}
      </DialogTitle>
      <DialogContent sx={{ pt: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Número de Habitación */}
          <TextField
            label="Número de Habitación *"
            value={formData.room_number}
            onChange={(e) => handleChange('room_number', e.target.value)}
            fullWidth
            placeholder="Ej: 101, 205A"
          />

          {/* Piso */}
          <TextField
            label="Piso *"
            type="number"
            value={formData.floor}
            onChange={(e) => handleChange('floor', parseInt(e.target.value) || 1)}
            fullWidth
            inputProps={{ min: 1, max: 50 }}
          />

          {/* Tipo de Habitación */}
          <TextField
            select
            label="Tipo de Habitación *"
            value={formData.room_type_id}
            onChange={(e) => handleChange('room_type_id', e.target.value)}
            fullWidth
          >
            {roomTypesArray.map((roomType: any) => (
              <MenuItem key={roomType.room_type_id} value={roomType.room_type_id}>
                {roomType.name} - {roomType.capacity} personas
              </MenuItem>
            ))}
          </TextField>

          {/* Estado */}
          <TextField
            select
            label="Estado *"
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value)}
            fullWidth
          >
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          {/* Imágenes de la habitación */}
          {mode === 'edit' && room && (
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                Imágenes de la habitación
              </Typography>
              
              {roomImages.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  No hay imágenes cargadas
                </Typography>
              ) : (
                <Box sx={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', 
                  gap: 2, 
                  mb: 2 
                }}>
                  {roomImages.map((image) => (
                    <Box key={image.file_id} sx={{ position: 'relative' }}>
                      <Box
                        sx={{
                          width: '100%',
                          height: 100,
                          borderRadius: 2,
                          overflow: 'hidden',
                          border: '1px solid #e0e0e0'
                        }}
                      >
                        <img
                          src={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'}/api/filestorage/${image.file_url || image.file_id}`}
                          alt="Habitación"
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover' 
                          }}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = '/images/placeholder-room.svg'; // Imagen placeholder si falla
                          }}
                        />
                      </Box>
                      <Button
                        size="small"
                        color="error"
                        variant="contained"
                        sx={{ 
                          position: 'absolute', 
                          top: 4, 
                          right: 4, 
                          minWidth: 'auto', 
                          width: 24, 
                          height: 24,
                          padding: 0,
                          fontSize: 10 
                        }}
                        onClick={() => handleDeleteImage(image.file_id)}
                        disabled={uploading}
                      >
                        ×
                      </Button>
                    </Box>
                  ))}
                </Box>
              )}
              
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  component="label"
                  disabled={uploading}
                  startIcon={uploading ? <CircularProgress size={16} /> : null}
                  sx={{ borderRadius: 2 }}
                >
                  {uploading ? 'Subiendo...' : 'Subir imagen'}
                  <input
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/gif"
                    hidden
                    onChange={handleImageUpload}
                  />
                </Button>
                <Typography variant="caption" color="text.secondary">
                  Formatos: JPG, PNG, GIF (máx. 5MB)
                </Typography>
              </Box>
            </Box>
          )}
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
          * Campos obligatorios
        </Typography>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose}>
          Cancelar
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained"
          disabled={isCreating || isUpdating}
        >
          {mode === 'create' ? 'Crear Habitación' : 'Guardar Cambios'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RoomFormModal;
