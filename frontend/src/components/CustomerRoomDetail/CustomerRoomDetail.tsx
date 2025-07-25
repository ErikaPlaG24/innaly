'use client'
import React, { useState } from 'react';
import Link from 'next/link';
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

interface Amenity {
  icon: React.ReactNode;
  name: string;
}

interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  guests: number;
  size: string;
  bedType: string;
  description: string;
  images: string[];
  amenities: Amenity[];
  available: boolean;
}

export default function CustomerRoomDetail() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Datos de ejemplo para la habitación
  const room: Room = {
    id: '201',
    name: 'Habitación Deluxe con Vista al Mar',
    type: 'Deluxe',
    price: 180,
    guests: 2,
    size: '35 m²',
    bedType: 'King Size',
    description: 'Nuestra habitación Deluxe ofrece un espacio amplio y elegante con vista panorámica al mar. Incluye una cómoda cama King Size, área de estar, escritorio y baño moderno con amenities de lujo. Perfecta para parejas o viajeros de negocios que buscan comodidad y estilo en un ambiente relajante frente al océano.',
    images: [
      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1586611292717-f828b167408c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      { icon: <Wifi className="text-blue-300" />, name: 'WiFi gratuito' },
      { icon: <AcUnit className="text-blue-300" />, name: 'Aire acondicionado' },
      { icon: <Tv className="text-blue-300" />, name: 'TV HD 55"' },
      { icon: <LocalBar className="text-blue-300" />, name: 'Minibar' },
      { icon: <BeachAccess className="text-blue-300" />, name: 'Vista al mar' },
      { icon: <Bathtub className="text-blue-300" />, name: 'Baño privado' },
      { icon: <Coffee className="text-blue-300" />, name: 'Cafetera' },
      { icon: <Security className="text-blue-300" />, name: 'Caja fuerte' },
      { icon: <Spa className="text-blue-300" />, name: 'Amenities de lujo' },
      { icon: <Chair className="text-blue-300" />, name: 'Área de estar' },
      { icon: <Work className="text-blue-300" />, name: 'Escritorio' },
      { icon: <Thermostat className="text-blue-300" />, name: 'Control de clima' }
    ],
    available: true
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-blue-200 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span className="mx-2">›</span>
          <Link href="/customer/rooms" className="hover:text-white transition-colors">Habitaciones</Link>
          <span className="mx-2">›</span>
          <span className="text-white">{room.name}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {room.name}
          </h1>
          <div className="flex justify-center items-center gap-4 text-blue-100">
            <span className="bg-blue-600/30 px-4 py-2 rounded-full">{room.type}</span>
            <span className="bg-blue-600/30 px-4 py-2 rounded-full">{room.guests} huéspedes</span>
            <span className="bg-blue-600/30 px-4 py-2 rounded-full">{room.size}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Galería de imágenes */}
          <div className="space-y-4">
            {/* Imagen principal */}
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={room.images[currentImageIndex]}
                alt={room.name}
                className="w-full h-full object-cover"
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
                {room.images.map((_, index) => (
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
              {room.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-20 rounded-lg overflow-hidden transition-all duration-300 ${
                    index === currentImageIndex ? 'ring-2 ring-white opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${room.name} ${index + 1}`}
                    className="w-full h-full object-cover"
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
                  <span className="text-3xl font-bold text-white">${room.price}</span>
                  <span className="text-blue-200 ml-2">por noche</span>
                </div>
                <div className={`px-4 py-2 rounded-full font-medium ${
                  room.available 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {room.available ? 'Disponible' : 'Ocupada'}
                </div>
              </div>

              {/* Detalles rápidos */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-blue-300 mb-1">
                    <Chair fontSize="large" />
                  </div>
                  <div className="text-white font-medium">{room.bedType}</div>
                  <div className="text-blue-200 text-sm">Cama</div>
                </div>
                <div className="text-center">
                  <div className="text-blue-300 mb-1">
                    <Star fontSize="large" />
                  </div>
                  <div className="text-white font-medium">{room.guests} huéspedes</div>
                  <div className="text-blue-200 text-sm">Capacidad</div>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="flex gap-3">
                <Link 
                  href="/customer/seleccionHabitacion"
                  className="flex-1 text-center bg-white hover:bg-gray-100 text-blue-600 font-bold py-3 px-6 rounded-lg transition-colors duration-300"
                >
                  Reservar ahora
                </Link>
                <Link 
                  href="/customer/rooms"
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
                {room.description}
              </p>
            </div>

            {/* Amenidades */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Amenidades incluidas</h3>
              <div className="grid grid-cols-2 gap-3">
                {room.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span>{amenity.icon}</span>
                    <span className="text-blue-100">{amenity.name}</span>
                  </div>
                ))}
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
