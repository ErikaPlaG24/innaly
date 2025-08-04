'use client'
import { Button, CircularProgress } from '@mui/material';
import { Star } from '@mui/icons-material';
import Link from 'next/link';
import { useGetAllRoomsQuery, useGetAllRoomTypesQuery } from '@/store/store';
import { formatPrice } from '@/utils/hotelLogic';

export default function Rooms() {
  const { data: roomsData, isLoading: roomsLoading } = useGetAllRoomsQuery();
  const { data: roomTypesData, isLoading: typesLoading } = useGetAllRoomTypesQuery();

  if (roomsLoading || typesLoading) {
    return (
      <section className="py-16 px-4" style={{ backgroundColor: 'rgba(100, 181, 246, 0.9)' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Nuestras Habitaciones
          </h2>
          <div className="flex justify-center">
            <CircularProgress />
          </div>
        </div>
      </section>
    );
  }

  // Obtener solo las primeras 3 habitaciones disponibles
  const availableRooms = roomsData?.rooms?.filter(room => room.status === 'available').slice(0, 3) || [];

  // Crear un mapa de tipos de habitación para fácil acceso
  const roomTypesMap = new Map();
  roomTypesData?.room_types?.forEach(type => {
    roomTypesMap.set(type.room_type_id, type);
  });

  // Función para obtener amenidades como array
  const getAmenitiesArray = (amenities: string) => {
    return amenities ? amenities.split(',').slice(0, 3).map(a => a.trim()) : [];
  };

  // Función para generar rating aleatorio (ya que no está en la BD)
  const generateRating = (roomId: string) => {
    const ratings = [4.5, 4.6, 4.7, 4.8, 4.9, 5.0];
    const index = parseInt(roomId.slice(-1), 16) % ratings.length;
    return ratings[index];
  };

  return (
    <section className="py-16 px-4" style={{ backgroundColor: 'rgba(100, 181, 246, 0.9)' }}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Nuestras Habitaciones
        </h2>
        
        {availableRooms.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">No hay habitaciones disponibles en este momento.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {availableRooms.map((room) => {
              // Obtener el tipo de habitación correspondiente
              const roomType = roomTypesMap.get(room.room_type_id);
              const amenities = getAmenitiesArray(roomType?.amenities || '');
              const rating = generateRating(room.room_id);
              const price = roomType?.base_price ? parseFloat(roomType.base_price) : 0;
              
              // Obtener la primera imagen de la habitación o usar placeholder
              const roomImage = room.photos && room.photos.length > 0 
                ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'}/api/filestorage/${room.photos[0]}`
                : "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80";
              
              return (
                <div 
                  key={room.room_id} 
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="overflow-hidden relative">
                    <img
                      src={roomImage}
                      alt={roomType?.name || 'Habitación'}
                      className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        // Fallback a imagen por defecto si falla la carga
                        e.currentTarget.src = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80";
                      }}
                    />
                    {/* Badge superior derecho */}
                    <div className="absolute top-3 right-3">
                      <span className="bg-white/90 text-gray-800 px-2 py-1 rounded-md text-xs font-medium backdrop-blur-sm">
                        #{room.room_number}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-xl font-semibold text-gray-800">
                          {roomType?.name || 'Habitación'}
                        </h4>
                        <p className="text-sm text-gray-500">
                          Habitación {room.room_number} • Piso {room.floor}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star sx={{ color: '#ffd700', fontSize: 18 }} />
                        <span className="text-sm font-semibold text-gray-600">{rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                      {roomType?.description || `Habitación ${room.room_number} en el piso ${room.floor}.`}
                    </p>
                    
                    {/* Información de capacidad */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                        {roomType?.capacity || 2} huésped{(roomType?.capacity || 2) > 1 ? 'es' : ''}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        Piso {room.floor}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {amenities.length > 0 ? (
                        amenities.map((feature, idx) => (
                          <span 
                            key={idx}
                            className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium"
                          >
                            {feature}
                          </span>
                        ))
                      ) : (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                          Sin amenidades
                        </span>
                      )}
                    </div>
                    
                    {/* Badge de disponibilidad */}
                    <div className="mb-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <svg className="-ml-0.5 mr-1.5 h-2 w-2 text-green-400" fill="currentColor" viewBox="0 0 8 8">
                          <circle cx={4} cy={4} r={3} />
                        </svg>
                        Disponible ahora
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-red-500 text-2xl font-bold">
                            {formatPrice(price)}
                          </span>
                          <span className="text-gray-600 text-sm">
                            /noche
                          </span>
                        </div>
                        {price > 0 && (
                          <p className="text-xs text-gray-500 mt-1">
                            Impuestos incluidos
                          </p>
                        )}
                      </div>
                      
                      <Link href="/customer/rooms" passHref>
                        <Button 
                          variant="contained" 
                          size="medium"
                          sx={{ 
                            backgroundColor: '#1976d2',
                            px: 3,
                            py: 1,
                            fontSize: '14px',
                            fontWeight: 600,
                            textTransform: 'none',
                            borderRadius: '8px',
                            '&:hover': {
                              backgroundColor: '#1565c0'
                            }
                          }}
                        >
                          Reservar ahora
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
