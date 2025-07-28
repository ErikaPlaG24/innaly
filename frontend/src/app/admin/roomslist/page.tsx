'use client';

import React, { useState } from 'react';
import { Container, Box, Tabs, Tab, Paper } from '@mui/material';
import AdminLayout from '@/components/Admin/AdminLayout';
import AdminProtectedRoute from '@/components/ProtectedRoute/AdminProtectedRoute';
import RoomsListHeader from '@/components/RoomsList/RoomsListHeader';
import RoomsFilters from '@/components/RoomsList/RoomsFilters';
import RoomsTable from '@/components/RoomsList/RoomsTable';
import RoomFormModal from '@/components/Room/RoomFormModal';
import { RoomTypesHeader, RoomTypesTable, RoomTypeFormModal } from '@/components/RoomTypes';
import { useGetAllRoomsQuery, useGetAllRoomTypesQuery } from '@/store/store';

export default function RoomsListPage() {
  // Estado para las pestañas
  const [currentTab, setCurrentTab] = useState(0);
  
  // Estados locales para filtros de habitaciones
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [floorFilter, setFloorFilter] = useState<number | null>(null);
  const [typeFilter, setTypeFilter] = useState<number | null>(null);
  const [searchFilter, setSearchFilter] = useState('');
  
  // Estados para modales de habitaciones
  const [createRoomModalOpen, setCreateRoomModalOpen] = useState(false);
  
  // Estados para modales de tipos de habitación
  const [createRoomTypeModalOpen, setCreateRoomTypeModalOpen] = useState(false);

  // Queries para obtener habitaciones y tipos
  const {
    data: roomsData,
    error: roomsError,
    isLoading: roomsLoading,
  } = useGetAllRoomsQuery();

  const {
    data: roomTypesData,
    error: roomTypesError,
    isLoading: roomTypesLoading,
  } = useGetAllRoomTypesQuery();

  // Debug: verificar estructura de datos
  console.log('Rooms Data:', roomsData);
  console.log('Room Types Data:', roomTypesData);

  // Verificar si rooms también viene en un objeto wrapper
  const roomsArray = roomsData?.rooms || [];
  const roomTypesArray = roomTypesData?.room_types || [];

  // Crear un mapa de tipos de habitación para búsqueda rápida
  const roomTypesMap = roomTypesArray.reduce((acc: any, roomType: any) => {
    acc[roomType.room_type_id] = roomType;
    return acc;
  }, {});

  // Calcular pisos disponibles de todas las habitaciones
  const availableFloors = Array.from(
    new Set(roomsArray.map((room: any) => room.floor))
  ).sort((a, b) => a - b);

  // Filtrar habitaciones basado en los filtros actuales
  const filteredRooms = Array.isArray(roomsArray) ? roomsArray.filter((room: any) => {
    const matchesStatus = statusFilter === 'Todos' || room.status === statusFilter;
    const matchesFloor = floorFilter === null || room.floor === floorFilter;
    const matchesType = typeFilter === null || room.room_type_id === typeFilter;
    const searchTerm = searchFilter.toLowerCase();
    const matchesSearch = 
      room.room_number.toLowerCase().includes(searchTerm) ||
      room.room_id.toLowerCase().includes(searchTerm);
    
    return matchesStatus && matchesFloor && matchesType && matchesSearch;
  }) : [];

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  if (roomsLoading || roomTypesLoading) {
    return (
      <AdminProtectedRoute>
        <AdminLayout 
          title=""
          breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Habitaciones' }]}
        >
          <Container maxWidth="xl" sx={{ py: 3 }}>
            <div>Cargando datos...</div>
          </Container>
        </AdminLayout>
      </AdminProtectedRoute>
    );
  }

  if (roomsError || roomTypesError) {
    return (
      <AdminProtectedRoute>
        <AdminLayout 
          title=""
          breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Habitaciones' }]}
        >
          <Container maxWidth="xl" sx={{ py: 3 }}>
            <div>Error al cargar los datos</div>
          </Container>
        </AdminLayout>
      </AdminProtectedRoute>
    );
  }

  return (
    <AdminProtectedRoute>
      <AdminLayout 
        title=""
        breadcrumbItems={[{ label: 'Admin/Staff' }, { label: 'Habitaciones' }]}
      >
        <Container maxWidth="xl" sx={{ py: 3 }}>
        {/* Pestañas para navegación */}
        <Paper sx={{ mb: 3 }}>
          <Tabs 
            value={currentTab} 
            onChange={handleTabChange}
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="Habitaciones" />
            <Tab label="Tipos de Habitación" />
          </Tabs>
        </Paper>

        {/* Contenido de la pestaña Habitaciones */}
        {currentTab === 0 && (
          <Box>
            <RoomsListHeader onCreateClick={() => setCreateRoomModalOpen(true)} />
            
            <RoomsFilters
              search={searchFilter}
              setSearch={setSearchFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              floorFilter={floorFilter}
              setFloorFilter={setFloorFilter}
              typeFilter={typeFilter}
              setTypeFilter={setTypeFilter}
              roomTypes={roomTypesArray}
              availableFloors={availableFloors}
            />
            
            <RoomsTable 
              rooms={filteredRooms} 
              roomTypesMap={roomTypesMap}
            />
            
            {/* Modal para crear habitación */}
            <RoomFormModal
              open={createRoomModalOpen}
              onClose={() => setCreateRoomModalOpen(false)}
              mode="create"
            />
          </Box>
        )}

        {/* Contenido de la pestaña Tipos de Habitación */}
        {currentTab === 1 && (
          <Box>
            <RoomTypesHeader onCreateClick={() => setCreateRoomTypeModalOpen(true)} />
            
            <RoomTypesTable roomTypes={roomTypesArray} />
            
            {/* Modal para crear tipo de habitación */}
            <RoomTypeFormModal
              open={createRoomTypeModalOpen}
              onClose={() => setCreateRoomTypeModalOpen(false)}
              mode="create"
            />
          </Box>
        )}
      </Container>
    </AdminLayout>
    </AdminProtectedRoute>
  );
}
