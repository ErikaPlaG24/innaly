'use client'
import React from 'react';
import Link from 'next/link';
import { 
  Receipt, 
  Hotel, 
  CalendarToday, 
  Person, 
  Payment, 
  CheckCircle 
} from '@mui/icons-material';

interface ReservationItem {
  description: string;
  amount: number;
}

interface Reservation {
  id: string;
  code: string;
  status: 'Confirmada' | 'Pendiente' | 'Cancelada';
  createdDate: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  checkInTime: string;
  checkOutTime: string;
  roomType: string;
  roomNumber: string;
  capacity: string;
  bedType: string;
  services: string[];
  guestName: string;
  email: string;
  phone: string;
  specialNotes: string;
  items: ReservationItem[];
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  cancellationPolicy: string;
}

export default function CustomerReservationDetail() {
  // Datos de ejemplo para la reserva
  const reservation: Reservation = {
    id: 'RES-001',
    code: '#HP2024-78945',
    status: 'Confirmada',
    createdDate: '15 de Octubre, 2024',
    checkInDate: '25 de Julio, 2025',
    checkOutDate: '30 de Julio, 2025',
    nights: 5,
    checkInTime: '15:00',
    checkOutTime: '12:00',
    roomType: 'Habitación Deluxe con Vista al Mar',
    roomNumber: '201',
    capacity: '2 adultos',
    bedType: '1 cama King size',
    services: ['Desayuno buffet', 'WiFi gratuito', 'Acceso a piscina', 'Servicio a la habitación'],
    guestName: 'María González Rodríguez',
    email: 'maria.gonzalez@example.com',
    phone: '+51 987 654 321',
    specialNotes: 'Celebrando aniversario de bodas - Solicito decoración romántica',
    items: [
      { description: 'Habitación Deluxe x 5 noches', amount: 900.00 },
      { description: 'Desayuno buffet (2 personas x 5 días)', amount: 150.00 },
      { description: 'Impuestos y cargos (12%)', amount: 126.00 },
      { description: 'Cargo por servicio', amount: 45.00 }
    ],
    total: 1221.00,
    paymentMethod: 'Tarjeta de crédito (Visa ****4242)',
    paymentStatus: 'Pagado',
    cancellationPolicy: 'Reembolso completo hasta 7 días antes del check-in'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmada':
        return 'bg-green-500 text-white';
      case 'Pendiente':
        return 'bg-yellow-500 text-white';
      case 'Cancelada':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const formatDate = (dateString: string) => {
    return dateString;
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-blue-200 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span className="mx-2">›</span>
          <span className="text-white">Mi Reserva</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Detalles de tu Reserva
          </h1>
          <div className="flex justify-center items-center gap-4 text-blue-100">
            <span className="bg-blue-600/30 px-4 py-2 rounded-full">{reservation.code}</span>
            <span className={`px-4 py-2 rounded-full font-medium ${getStatusColor(reservation.status)}`}>
              {reservation.status}
            </span>
          </div>
        </div>

        <div className="space-y-8">
          {/* Información de la reserva */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Receipt className="text-blue-300" fontSize="large" />
              Información de la Reserva
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-blue-200 text-sm">Código de reserva</label>
                <p className="text-white font-mono text-lg">{reservation.code}</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Fecha de creación</label>
                <p className="text-white text-lg">{reservation.createdDate}</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Estado</label>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                  {reservation.status}
                </span>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Método de pago</label>
                <p className="text-white text-lg">{reservation.paymentMethod}</p>
              </div>
            </div>
          </div>

          {/* Detalles de la habitación */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Hotel className="text-blue-300" fontSize="large" />
              Habitación Reservada
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <label className="text-blue-200 text-sm">Tipo de habitación</label>
                  <p className="text-white text-xl font-semibold">{reservation.roomType}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-blue-200 text-sm">Número</label>
                    <p className="text-white text-lg">#{reservation.roomNumber}</p>
                  </div>
                  <div>
                    <label className="text-blue-200 text-sm">Capacidad</label>
                    <p className="text-white text-lg">{reservation.capacity}</p>
                  </div>
                </div>
                <div>
                  <label className="text-blue-200 text-sm">Tipo de cama</label>
                  <p className="text-white text-lg">{reservation.bedType}</p>
                </div>
              </div>
              <div>
                <label className="text-blue-200 text-sm mb-3 block">Servicios incluidos</label>
                <div className="space-y-2">
                  {reservation.services.map((service, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="text-green-400" fontSize="small" />
                      <span className="text-blue-100">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Fechas de estadía */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <CalendarToday className="text-blue-300" fontSize="large" />
              Fechas de Estadía
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <label className="text-blue-200 text-sm">Check-in</label>
                <p className="text-white text-xl font-semibold">{formatDate(reservation.checkInDate)}</p>
                <p className="text-blue-200">{reservation.checkInTime}</p>
              </div>
              <div className="text-center">
                <label className="text-blue-200 text-sm">Check-out</label>
                <p className="text-white text-xl font-semibold">{formatDate(reservation.checkOutDate)}</p>
                <p className="text-blue-200">{reservation.checkOutTime}</p>
              </div>
              <div className="text-center">
                <label className="text-blue-200 text-sm">Duración</label>
                <p className="text-white text-xl font-semibold">{reservation.nights} noches</p>
                <p className="text-blue-200">estancia</p>
              </div>
            </div>
          </div>

          {/* Información del huésped */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Person className="text-blue-300" fontSize="large" />
              Información del Huésped
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-blue-200 text-sm">Nombre completo</label>
                <p className="text-white text-lg">{reservation.guestName}</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Correo electrónico</label>
                <p className="text-white text-lg">{reservation.email}</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Teléfono</label>
                <p className="text-white text-lg">{reservation.phone}</p>
              </div>
              <div>
                <label className="text-blue-200 text-sm">Notas especiales</label>
                <p className="text-white text-lg">{reservation.specialNotes}</p>
              </div>
            </div>
          </div>

          {/* Resumen de pago */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Payment className="text-blue-300" fontSize="large" />
              Resumen de Pago
            </h2>
            
            {/* Items */}
            <div className="space-y-3 mb-6">
              {reservation.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-blue-100">{item.description}</span>
                  <span className="text-white font-semibold">${item.amount.toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="border-t border-white/20 pt-4">
              <div className="flex justify-between items-center text-xl">
                <span className="text-white font-bold">Total pagado:</span>
                <span className="text-white font-bold">${reservation.total.toLocaleString(undefined, {minimumFractionDigits:2})}</span>
              </div>
              <div className="mt-2 text-right">
                <span className="text-green-400 font-medium">{reservation.paymentStatus}</span>
              </div>
            </div>

            {/* Política de cancelación */}
            <div className="mt-6 p-4 bg-blue-600/20 rounded-lg border border-blue-400/30">
              <h4 className="text-white font-semibold mb-2">Política de Cancelación</h4>
              <p className="text-blue-100 text-sm">{reservation.cancellationPolicy}</p>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/customer/room"
              className="text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Ver habitación
            </Link>
            <Link 
              href="/"
              className="text-center bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300 border border-white/30"
            >
              Volver al inicio
            </Link>
            <button className="bg-red-600/20 hover:bg-red-600/30 text-red-300 font-medium py-3 px-8 rounded-lg transition-colors duration-300 border border-red-400/30">
              Cancelar reserva
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
