'use client'
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { 
  People, 
  SquareFoot, 
  Star,
  CheckCircle
} from '@mui/icons-material';
import { CircularProgress } from '@mui/material';
import { 
  useGetAllRoomsQuery, 
  useGetAllRoomTypesQuery 
} from '@/store/store';
import { 
  filterAvailableRoomsForCustomer, 
  formatPrice, 
  calculateBookingCost, 
  calculateNights 
} from '@/utils/hotelLogic';

export default function CustomerRoomsList() {
  const searchParams = useSearchParams();
  
  // Obtener parámetros de búsqueda
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = parseInt(searchParams.get('guests') || '1');
  const roomTypeFromURL = searchParams.get('roomType') || 'all';
  
  const [selectedFilter, setSelectedFilter] = useState(roomTypeFromURL);
  
  const { data: roomsData, isLoading: roomsLoading } = useGetAllRoomsQuery();
  const { data: roomTypesData, isLoading: typesLoading } = useGetAllRoomTypesQuery();
  
  const [filteredRooms, setFilteredRooms] = useState<any[]>([]);
  
  // Crear un mapa de tipos de habitación para fácil acceso
  const roomTypesMap = new Map();
  roomTypesData?.room_types?.forEach(type => {
    roomTypesMap.set(type.room_type_id, type);
  });
  
  useEffect(() => {
    if (roomsData?.rooms && checkIn && checkOut) {
      const availableRooms = filterAvailableRoomsForCustomer(
        roomsData.rooms,
        {
          checkIn,
          checkOut,
          guests,
          ...(selectedFilter !== 'all' && { roomType: selectedFilter })
        }
      );
      
      // Mapear las habitaciones con sus tipos
      const roomsWithTypes = availableRooms.map(room => {
        const roomType = roomTypesMap.get(room.room_type_id);
        return {
          ...room,
          room_type: roomType
        };
      });
      
      setFilteredRooms(roomsWithTypes);
    } else if (roomsData?.rooms && !checkIn && !checkOut) {
      // Si no hay fechas, mostrar habitaciones disponibles
      const availableRooms = roomsData.rooms.filter(room => room.status === 'available');
      const roomsWithTypes = availableRooms.map(room => {
        const roomType = roomTypesMap.get(room.room_type_id);
        return {
          ...room,
          room_type: roomType
        };
      });
      
      // Aplicar filtro de tipo si está seleccionado
      if (selectedFilter === 'all') {
        setFilteredRooms(roomsWithTypes);
      } else {
        const filtered = roomsWithTypes.filter(room => 
          room.room_type?.name.toLowerCase() === selectedFilter
        );
        setFilteredRooms(filtered);
      }
    }
  }, [roomsData, checkIn, checkOut, guests, selectedFilter, roomTypesData]);

  // Actualizar selectedFilter cuando cambie el parámetro de URL
  useEffect(() => {
    setSelectedFilter(roomTypeFromURL);
  }, [roomTypeFromURL]);
  
  if (roomsLoading || typesLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <CircularProgress />
      </div>
    );
  }
  
  if (!checkIn || !checkOut) {
    // Mostrar todas las habitaciones disponibles si no hay fechas
  }
  
  const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 0;
  const uniqueRoomTypes = roomTypesData?.room_types || [];

  const filters = [
    { id: 'all', label: 'Todas las habitaciones' },
    ...uniqueRoomTypes.map(type => ({
      id: type.name.toLowerCase(),
      label: type.name
    }))
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {checkIn && checkOut ? 'Habitaciones Disponibles' : 'Nuestras Habitaciones'}
        </h1>
        {checkIn && checkOut ? (
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Del {new Date(checkIn).toLocaleDateString()} al {new Date(checkOut).toLocaleDateString()} 
            • {nights} {nights === 1 ? 'noche' : 'noches'} • {guests} {guests === 1 ? 'huésped' : 'huéspedes'}
          </p>
        ) : (
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Descubre la comodidad y elegancia en cada una de nuestras habitaciones diseñadas para tu máximo confort
          </p>
        )}
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setSelectedFilter(filter.id)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              selectedFilter === filter.id
                ? 'bg-white text-blue-600 shadow-lg'
                : 'bg-blue-600/20 text-white border border-white/30 hover:bg-white/10'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Grid de habitaciones */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRooms.map((room) => {
          const totalCost = checkIn && checkOut ? calculateBookingCost(
            room.room_type,
            checkIn,
            checkOut,
            guests,
            0
          ) : 0;

          const amenities = room.room_type?.amenities?.split(',').map((a: string) => a.trim()) || [];
          const price = room.room_type?.base_price ? parseFloat(room.room_type.base_price) : 0;

          return (
            <div
              key={room.room_id}
              className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105"
            >
              {/* Imagen */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.photos && room.photos.length > 0 
                    ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'}/api/filestorage/${room.photos[0]}`
                    : "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  }
                  alt={room.room_type?.name || 'Habitación'}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                  }}
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Disponible
                  </span>
                </div>
              </div>

              {/* Contenido */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{room.room_type?.name || 'Habitación'}</h3>
                    <p className="text-blue-200">Habitación {room.room_number}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">{formatPrice(price)}</p>
                    <p className="text-blue-200 text-sm">por noche</p>
                  </div>
                </div>

                {/* Detalles */}
                <div className="flex justify-between text-blue-200 mb-4">
                  <span className="flex items-center">
                    <People className="w-4 h-4 mr-1" />
                    {room.room_type?.capacity || 2} huéspedes
                  </span>
                  <span className="flex items-center">
                    <SquareFoot className="w-4 h-4 mr-1" />
                    Piso {room.floor}
                  </span>
                </div>

                {/* Amenidades */}
                <div className="mb-6">
                  <h4 className="text-white font-medium mb-2">Amenidades:</h4>
                  <div className="flex flex-wrap gap-2">
                    {amenities.length > 0 ? (
                      <>
                        {amenities.slice(0, 3).map((amenity: string, index: number) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-blue-600/30 text-blue-100 rounded-full text-xs"
                          >
                            {amenity}
                          </span>
                        ))}
                        {amenities.length > 3 && (
                          <span className="px-3 py-1 bg-blue-600/30 text-blue-100 rounded-full text-xs">
                            +{amenities.length - 3} más
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="px-3 py-1 bg-blue-600/30 text-blue-100 rounded-full text-xs">
                        Sin amenidades especificadas
                      </span>
                    )}
                  </div>
                </div>

                {/* Precio total si hay fechas */}
                {checkIn && checkOut && (
                  <div className="mb-4 p-3 bg-blue-600/20 rounded-lg">
                    <div className="text-center">
                      <div className="text-sm text-blue-200">Total por {nights} {nights === 1 ? 'noche' : 'noches'}</div>
                      <div className="text-xl font-bold text-white">{formatPrice(totalCost)}</div>
                    </div>
                  </div>
                )}

                {/* Botones */}
                <div className="flex gap-3">
                  <Link 
                    href={`/customer/room/${room.room_id}${checkIn && checkOut ? `?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}` : ''}`}
                    className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-300"
                  >
                    Ver detalles
                  </Link>
                  <Link 
                    href={`/customer/formularioReserva?roomId=${room.room_id}${checkIn && checkOut ? `&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}` : ''}`}
                    className="flex-1 text-center bg-white hover:bg-gray-100 text-blue-600 font-medium py-3 px-4 rounded-lg transition-colors duration-300"
                  >
                    Reservar ahora
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* No results */}
      {filteredRooms.length === 0 && (
        <div className="text-center py-16">
          <h3 className="text-2xl font-bold text-white mb-4">
            No hay habitaciones disponibles
          </h3>
          <p className="text-blue-200 mb-6">
            {checkIn && checkOut 
              ? 'No encontramos habitaciones disponibles para las fechas y criterios seleccionados.'
              : 'Prueba con otro filtro o contacta con nosotros para más opciones.'
            }
          </p>
          {checkIn && checkOut && (
            <Link 
              href="/customer/seleccionHabitacion" 
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              Cambiar fechas o criterios
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
