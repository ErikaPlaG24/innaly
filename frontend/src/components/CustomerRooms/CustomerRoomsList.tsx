'use client'
import React, { useState } from 'react';
import Link from 'next/link';
import { 
  People, 
  SquareFoot, 
  Star,
  CheckCircle
} from '@mui/icons-material';

interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  guests: number;
  size: string;
  image: string;
  amenities: string[];
  available: boolean;
}

export default function CustomerRoomsList() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Datos de ejemplo de habitaciones
  const rooms: Room[] = [
    {
      id: '101',
      name: 'Habitación Estándar',
      type: 'Estándar',
      price: 120,
      guests: 2,
      size: '25 m²',
      image: 'https://images.unsplash.com/photo-1586611292717-f828b167408c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      amenities: ['WiFi gratuito', 'Aire acondicionado', 'TV HD'],
      available: true
    },
    {
      id: '201',
      name: 'Habitación Deluxe',
      type: 'Deluxe',
      price: 180,
      guests: 2,
      size: '35 m²',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      amenities: ['WiFi gratuito', 'Aire acondicionado', 'TV HD', 'Minibar', 'Vista al mar'],
      available: true
    },
    {
      id: '301',
      name: 'Suite Presidencial',
      type: 'Suite',
      price: 350,
      guests: 4,
      size: '60 m²',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      amenities: ['WiFi gratuito', 'Aire acondicionado', 'TV HD', 'Minibar', 'Vista al mar', 'Jacuzzi', 'Sala de estar'],
      available: false
    },
    {
      id: '102',
      name: 'Habitación Familiar',
      type: 'Familiar',
      price: 220,
      guests: 4,
      size: '45 m²',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      amenities: ['WiFi gratuito', 'Aire acondicionado', 'TV HD', 'Sofá cama'],
      available: true
    },
    {
      id: '202',
      name: 'Habitación Superior',
      type: 'Superior',
      price: 150,
      guests: 2,
      size: '30 m²',
      image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      amenities: ['WiFi gratuito', 'Aire acondicionado', 'TV HD', 'Balcón'],
      available: true
    },
    {
      id: '302',
      name: 'Suite Junior',
      type: 'Suite',
      price: 280,
      guests: 3,
      size: '50 m²',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      amenities: ['WiFi gratuito', 'Aire acondicionado', 'TV HD', 'Minibar', 'Vista al jardín', 'Sala de estar'],
      available: true
    }
  ];

  const filteredRooms = selectedFilter === 'all' 
    ? rooms 
    : rooms.filter(room => room.type.toLowerCase() === selectedFilter);

  const filters = [
    { id: 'all', label: 'Todas las habitaciones' },
    { id: 'estándar', label: 'Estándar' },
    { id: 'superior', label: 'Superior' },
    { id: 'deluxe', label: 'Deluxe' },
    { id: 'familiar', label: 'Familiar' },
    { id: 'suite', label: 'Suite' },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Nuestras Habitaciones
        </h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
          Descubre la comodidad y elegancia en cada una de nuestras habitaciones diseñadas para tu máximo confort
        </p>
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
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105"
          >
            {/* Imagen */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  room.available 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {room.available ? 'Disponible' : 'Ocupada'}
                </span>
              </div>
            </div>

            {/* Contenido */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{room.name}</h3>
                  <p className="text-blue-200">{room.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-white">${room.price}</p>
                  <p className="text-blue-200 text-sm">por noche</p>
                </div>
              </div>

              {/* Detalles */}
              <div className="flex justify-between text-blue-200 mb-4">
                <span className="flex items-center">
                  <People className="w-4 h-4 mr-1" />
                  {room.guests} huéspedes
                </span>
                <span className="flex items-center">
                  <SquareFoot className="w-4 h-4 mr-1" />
                  {room.size}
                </span>
              </div>

              {/* Amenidades */}
              <div className="mb-6">
                <h4 className="text-white font-medium mb-2">Amenidades:</h4>
                <div className="flex flex-wrap gap-2">
                  {room.amenities.slice(0, 3).map((amenity, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-600/30 text-blue-100 rounded-full text-xs"
                    >
                      {amenity}
                    </span>
                  ))}
                  {room.amenities.length > 3 && (
                    <span className="px-3 py-1 bg-blue-600/30 text-blue-100 rounded-full text-xs">
                      +{room.amenities.length - 3} más
                    </span>
                  )}
                </div>
              </div>

              {/* Botones */}
              <div className="flex gap-3">
                <Link 
                  href={`/customer/room/${room.id}`}
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-300"
                >
                  Ver detalles
                </Link>
                {room.available && (
                  <Link 
                    href="/customer/seleccionHabitacion"
                    className="flex-1 text-center bg-white hover:bg-gray-100 text-blue-600 font-medium py-3 px-4 rounded-lg transition-colors duration-300"
                  >
                    Reservar ahora
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No results */}
      {filteredRooms.length === 0 && (
        <div className="text-center py-16">
          <h3 className="text-2xl font-bold text-white mb-4">
            No hay habitaciones disponibles
          </h3>
          <p className="text-blue-200">
            Prueba con otro filtro o contacta con nosotros para más opciones.
          </p>
        </div>
      )}
    </div>
  );
}
