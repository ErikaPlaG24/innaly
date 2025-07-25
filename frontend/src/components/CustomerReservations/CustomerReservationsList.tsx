'use client'
import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Hotel, 
  CalendarToday, 
  Person,
  AttachMoney,
  Visibility,
  CheckCircle,
  Schedule,
  Cancel as CancelIcon
} from '@mui/icons-material';

interface Reservation {
  id: string;
  code: string;
  status: 'Confirmada' | 'Pendiente' | 'Cancelada' | 'Completada';
  roomType: string;
  roomNumber: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  guestName: string;
  total: number;
  createdDate: string;
}

export default function CustomerReservationsList() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Datos de ejemplo de reservas
  const reservations: Reservation[] = [
    {
      id: 'RES-001',
      code: '#HP2024-78945',
      status: 'Confirmada',
      roomType: 'Habitación Deluxe con Vista al Mar',
      roomNumber: '201',
      checkInDate: '25 de Julio, 2025',
      checkOutDate: '30 de Julio, 2025',
      nights: 5,
      guestName: 'María González Rodríguez',
      total: 1221.00,
      createdDate: '15 de Julio, 2025'
    },
    {
      id: 'RES-002',
      code: '#HP2024-78946',
      status: 'Completada',
      roomType: 'Habitación Superior',
      roomNumber: '105',
      checkInDate: '10 de Junio, 2025',
      checkOutDate: '12 de Junio, 2025',
      nights: 2,
      guestName: 'Carlos Mendoza',
      total: 350.00,
      createdDate: '1 de Junio, 2025'
    },
    {
      id: 'RES-003',
      code: '#HP2024-78947',
      status: 'Pendiente',
      roomType: 'Suite Presidencial',
      roomNumber: '301',
      checkInDate: '15 de Agosto, 2025',
      checkOutDate: '20 de Agosto, 2025',
      nights: 5,
      guestName: 'Ana Rodríguez',
      total: 1750.00,
      createdDate: '20 de Julio, 2025'
    },
    {
      id: 'RES-004',
      code: '#HP2024-78948',
      status: 'Cancelada',
      roomType: 'Habitación Familiar',
      roomNumber: '102',
      checkInDate: '5 de Mayo, 2025',
      checkOutDate: '8 de Mayo, 2025',
      nights: 3,
      guestName: 'Pedro González',
      total: 660.00,
      createdDate: '20 de Abril, 2025'
    }
  ];

  const filteredReservations = selectedFilter === 'all' 
    ? reservations 
    : reservations.filter(reservation => reservation.status.toLowerCase() === selectedFilter);

  const filters = [
    { id: 'all', label: 'Todas las reservas' },
    { id: 'confirmada', label: 'Confirmadas' },
    { id: 'pendiente', label: 'Pendientes' },
    { id: 'completada', label: 'Completadas' },
    { id: 'cancelada', label: 'Canceladas' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmada':
        return 'bg-green-500 text-white';
      case 'Pendiente':
        return 'bg-yellow-500 text-white';
      case 'Completada':
        return 'bg-blue-500 text-white';
      case 'Cancelada':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Confirmada':
        return <CheckCircle className="w-4 h-4" />;
      case 'Pendiente':
        return <Schedule className="w-4 h-4" />;
      case 'Completada':
        return <CheckCircle className="w-4 h-4" />;
      case 'Cancelada':
        return <CancelIcon className="w-4 h-4" />;
      default:
        return <Schedule className="w-4 h-4" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-blue-200 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span className="mx-2">›</span>
          <span className="text-white">Mis Reservas</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mis Reservas
          </h1>
          <p className="text-blue-200 text-lg md:text-xl max-w-2xl mx-auto">
            Gestiona y revisa todas tus reservas de hotel
          </p>
        </div>

        {/* Filtros */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedFilter === filter.id
                    ? 'bg-white text-blue-600 shadow-lg'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/30'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lista de reservas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredReservations.map((reservation) => (
            <div
              key={reservation.id}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 border border-white/20"
            >
              {/* Header de la reserva */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {reservation.code}
                  </h3>
                  <p className="text-blue-200 text-sm">
                    Creada el {reservation.createdDate}
                  </p>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                  {getStatusIcon(reservation.status)}
                  {reservation.status}
                </div>
              </div>

              {/* Información de la habitación */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Hotel className="text-blue-300" fontSize="small" />
                  <span className="text-white font-semibold">{reservation.roomType}</span>
                </div>
                <p className="text-blue-200 ml-6">
                  Habitación #{reservation.roomNumber}
                </p>
              </div>

              {/* Fechas */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <CalendarToday className="text-blue-300" fontSize="small" />
                  <span className="text-white font-semibold">Fechas de estadía</span>
                </div>
                <div className="ml-6 text-blue-200">
                  <p>{reservation.checkInDate} - {reservation.checkOutDate}</p>
                  <p className="text-sm">{reservation.nights} noche{reservation.nights > 1 ? 's' : ''}</p>
                </div>
              </div>

              {/* Huésped principal */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Person className="text-blue-300" fontSize="small" />
                  <span className="text-white font-semibold">Huésped principal</span>
                </div>
                <p className="text-blue-200 ml-6">{reservation.guestName}</p>
              </div>

              {/* Total */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <AttachMoney className="text-blue-300" fontSize="small" />
                  <span className="text-white font-semibold">Total pagado</span>
                </div>
                <p className="text-white text-xl font-bold ml-6">
                  ${reservation.total.toLocaleString(undefined, {minimumFractionDigits:2})}
                </p>
              </div>

              {/* Botón de acción */}
              <div className="flex gap-3">
                <Link 
                  href={`/customer/reserva/${reservation.id}`}
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <Visibility fontSize="small" />
                  Ver detalles
                </Link>
                {reservation.status === 'Confirmada' && (
                  <button className="flex-1 text-center bg-red-600/20 hover:bg-red-600/30 text-red-300 font-medium py-3 px-4 rounded-lg transition-colors duration-300 border border-red-400/30">
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* No results */}
        {filteredReservations.length === 0 && (
          <div className="text-center py-16">
            <Hotel className="text-blue-300 mx-auto mb-4" style={{ fontSize: '4rem' }} />
            <h3 className="text-2xl font-bold text-white mb-4">
              No hay reservas {selectedFilter !== 'all' ? filters.find(f => f.id === selectedFilter)?.label.toLowerCase() : ''}
            </h3>
            <p className="text-blue-200 mb-8">
              {selectedFilter === 'all' 
                ? 'Aún no has realizado ninguna reserva. ¡Explora nuestras habitaciones!'
                : 'Prueba con otro filtro o explora nuestras habitaciones disponibles.'
              }
            </p>
            <Link 
              href="/customer/rooms"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Ver habitaciones disponibles
            </Link>
          </div>
        )}

        {/* Botón para crear nueva reserva */}
        {filteredReservations.length > 0 && (
          <div className="text-center mt-12">
            <Link 
              href="/customer/rooms"
              className="inline-block bg-white hover:bg-gray-100 text-blue-600 font-bold py-4 px-8 rounded-lg transition-colors duration-300 shadow-lg"
            >
              Hacer nueva reserva
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
