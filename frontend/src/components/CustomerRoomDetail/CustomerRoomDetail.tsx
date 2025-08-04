'use client'
import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { 
  Wifi, 
  AcUnit, 
  Tv, 
  LocalBar, 
  BeachAccess, 
  Bathtub, 
  Coffee, 
  Security, 
  Spa, 
  Chair, 
  Work, 
  Thermostat,
  ArrowBackIos,
  ArrowForwardIos,
  Star,
  CheckCircle,
  Cancel
} from '@mui/icons-material';
import { CircularProgress } from '@mui/material';
import { 
  useGetRoomByIdQuery,
  useGetAllRoomTypesQuery,
  useGetRoomImagesQuery 
} from '@/store/store';
import { 
  formatPrice, 
  calculateNights 
} from '@/utils/hotelLogic';

interface Amenity {
  icon: React.ReactNode;
  name: string;
}

export default function CustomerRoomDetail() {
  const params = useParams();
  const searchParams = useSearchParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const roomId = params?.id as string;
  const checkIn = searchParams?.get('checkIn') || '';
  const checkOut = searchParams?.get('checkOut') || '';
  const guests = searchParams?.get('guests') || '1';

  const { data: roomData, isLoading: roomLoading, error: roomError } = useGetRoomByIdQuery(roomId);
  const { data: roomTypesData, isLoading: roomTypesLoading } = useGetAllRoomTypesQuery();
  const { data: roomImages, isLoading: imagesLoading } = useGetRoomImagesQuery(roomId || '', {
    skip: !roomId
  });

  // Extraer el room del objeto respuesta
  const room = roomData?.room;

  // Encontrar el tipo de habitación correspondiente
  const roomType = roomTypesData?.room_types?.find(
    (type: any) => type.room_type_id === room?.room_type_id
  );

  const isLoading = roomLoading || roomTypesLoading;
  const error = roomError;

  // Calcular noches si hay fechas
  const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 0;

  // Función para obtener imagen aleatoria de habitación
  const getRandomRoomImage = () => {
    const roomImages = [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    ];
    return roomImages[Math.floor(Math.random() * roomImages.length)];
  };

  // Mapeo de amenidades con iconos
  const getAmenityIcon = (amenityName: string): React.ReactNode => {
    const amenityMap: { [key: string]: React.ReactNode } = {
      'wifi': <Wifi className="text-blue-300" />,
      'aire_acondicionado': <AcUnit className="text-blue-300" />,
      'television': <Tv className="text-blue-300" />,
      'minibar': <LocalBar className="text-blue-300" />,
      'vista_mar': <BeachAccess className="text-blue-300" />,
      'jacuzzi': <Bathtub className="text-blue-300" />,
      'cafetera': <Coffee className="text-blue-300" />,
      'caja_fuerte': <Security className="text-blue-300" />,
      'spa': <Spa className="text-blue-300" />,
      'escritorio': <Work className="text-blue-300" />,
      'climatizado': <Thermostat className="text-blue-300" />
    };
    return amenityMap[amenityName] || <Star className="text-blue-300" />;
  };

  // Parsear amenidades de la habitación
  const parseAmenities = (amenitiesString: string): Amenity[] => {
    if (!amenitiesString) return [];
    
    try {
      const amenitiesArray = amenitiesString.split(',').map(item => item.trim());
      return amenitiesArray.map(amenity => ({
        icon: getAmenityIcon(amenity.toLowerCase()),
        name: amenity.charAt(0).toUpperCase() + amenity.slice(1).replace('_', ' ')
      }));
    } catch {
      return [];
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <CircularProgress size={60} className="text-white mb-4" />
            <p className="text-white text-xl">Cargando detalles de la habitación...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center min-h-[400px] flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-white mb-4">Habitación no encontrada</h2>
          <Link 
            href="/customer/rooms" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors inline-block max-w-xs mx-auto"
          >
            Ver todas las habitaciones
          </Link>
        </div>
      </div>
    );
  }

  // Verificar si tenemos los datos del tipo de habitación
  if (!roomType) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <CircularProgress size={60} className="text-white mb-4" />
            <p className="text-white text-xl">Cargando información del tipo de habitación...</p>
          </div>
        </div>
      </div>
    );
  }

  // Preparar datos para mostrar
  const displayAmenities = roomType?.amenities 
    ? parseAmenities(roomType.amenities)
    : [];

  // Convertir precio a número si viene como string
  const roomPrice = roomType?.base_price ? parseFloat(roomType.base_price) : 0;

  // Preparar imágenes - usar reales si existen, sino placeholders
  const images = roomImages && roomImages.length > 0 
    ? roomImages.map(img => `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'}/api/filestorage/${img.file_url}`)
    : [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1586611292717-f828b167408c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
      ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-blue-200 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span className="mx-2">›</span>
          <Link href={`/customer/rooms?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`} className="hover:text-white transition-colors">Habitaciones</Link>
          <span className="mx-2">›</span>
          <span className="text-white">{roomType?.name || 'Habitación'}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {roomType?.name || 'Habitación'}
          </h1>
          <div className="flex justify-center items-center gap-4 text-blue-100">
            <span className="bg-blue-600/30 px-4 py-2 rounded-full">Habitación {room.room_number}</span>
            <span className="bg-blue-600/30 px-4 py-2 rounded-full">{roomType?.capacity || 2} huéspedes</span>
            <span className="bg-blue-600/30 px-4 py-2 rounded-full">Piso {room.floor}</span>
            {checkIn && checkOut && nights > 0 && (
              <span className="bg-green-600/30 px-4 py-2 rounded-full">{nights} {nights === 1 ? 'noche' : 'noches'}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Galería de imágenes */}
          <div className="space-y-4">
            {/* Imagen principal */}
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={images[currentImageIndex]}
                alt={roomType?.name || 'Habitación'}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback si falla la carga
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                }}
              />
              
              {/* Controles de navegación */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
              >
                <ArrowBackIos />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
              >
                <ArrowForwardIos />
              </button>

              {/* Indicadores */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Miniaturas */}
            <div className="grid grid-cols-4 gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-20 rounded-lg overflow-hidden transition-all duration-300 ${
                    index === currentImageIndex ? 'ring-2 ring-white opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${roomType?.name || 'Habitación'} ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80';
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Información de la habitación */}
          <div className="space-y-8">
            {/* Precio y disponibilidad */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-3xl font-bold text-white">
                    {formatPrice(roomPrice)}
                  </span>
                  <span className="text-blue-200 ml-2">por noche</span>
                </div>
                <div className={`px-4 py-2 rounded-full font-medium ${
                  room.status === 'available' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {room.status === 'available' ? 'Disponible' : 
                   room.status === 'occupied' ? 'Ocupada' :
                   room.status === 'cleaning' ? 'En limpieza' :
                   room.status === 'maintenance' ? 'En mantenimiento' : 'No disponible'}
                </div>
              </div>

              {checkIn && checkOut && nights > 0 && (
                <div className="mb-4 p-4 bg-blue-600/20 rounded-lg">
                  <div className="flex justify-between text-blue-100 mb-2">
                    <span>Precio por noche:</span>
                    <span>{formatPrice(roomPrice)}</span>
                  </div>
                  <div className="flex justify-between text-blue-100 mb-2">
                    <span>Número de noches:</span>
                    <span>{nights}</span>
                  </div>
                  <hr className="border-blue-400/30 my-2" />
                  <div className="flex justify-between text-white font-bold">
                    <span>Total:</span>
                    <span>{formatPrice(roomPrice * nights)}</span>
                  </div>
                </div>
              )}

              {/* Detalles rápidos */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-blue-300 mb-1">
                    <Chair fontSize="large" />
                  </div>
                  <div className="text-white font-medium">#{room.room_number}</div>
                  <div className="text-blue-200 text-sm">Habitación</div>
                </div>
                <div className="text-center">
                  <div className="text-blue-300 mb-1">
                    <Star fontSize="large" />
                  </div>
                  <div className="text-white font-medium">{roomType?.capacity || 2} huéspedes</div>
                  <div className="text-blue-200 text-sm">Capacidad</div>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="flex gap-3">
                {room.status === 'available' ? (
                  <Link 
                    href={`/customer/formularioReserva?roomId=${room.room_id}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
                    className="flex-1 text-center bg-white hover:bg-gray-100 text-blue-600 font-bold py-3 px-6 rounded-lg transition-colors duration-300"
                  >
                    Reservar ahora
                  </Link>
                ) : (
                  <button 
                    disabled
                    className="flex-1 text-center bg-gray-500 text-gray-300 font-bold py-3 px-6 rounded-lg cursor-not-allowed"
                  >
                    No disponible
                  </button>
                )}
                <Link 
                  href={`/customer/rooms?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
                  className="flex-1 text-center bg-blue-600/30 hover:bg-blue-600/50 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300 border border-white/30"
                >
                  Ver más habitaciones
                </Link>
              </div>
            </div>

            {/* Descripción */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Descripción</h3>
              <p className="text-blue-100 leading-relaxed">
                {roomType?.description || 'Una habitación confortable y elegante diseñada para brindar una experiencia única de hospitalidad.'}
              </p>
            </div>

            {/* Amenidades */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Amenidades incluidas</h3>
              <div className="grid grid-cols-2 gap-3">
                {displayAmenities.length > 0 ? (
                  displayAmenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span>{amenity.icon}</span>
                      <span className="text-blue-100">{amenity.name}</span>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-blue-200 text-center py-4">
                    No hay amenidades especificadas para esta habitación
                  </div>
                )}
              </div>
            </div>

            {/* Políticas */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Políticas de la habitación</h3>
              <div className="space-y-3 text-blue-100">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-400" fontSize="small" />
                  <span>Check-in: 15:00 hrs</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-400" fontSize="small" />
                  <span>Check-out: 12:00 hrs</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-400" fontSize="small" />
                  <span>Cancelación gratuita hasta 24 hrs antes</span>
                </div>
                <div className="flex items-center gap-3">
                  <Cancel className="text-red-400" fontSize="small" />
                  <span>No se permiten mascotas</span>
                </div>
                <div className="flex items-center gap-3">
                  <Cancel className="text-red-400" fontSize="small" />
                  <span>Prohibido fumar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
