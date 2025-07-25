'use client'
import { Button } from '@mui/material';
import { Star } from '@mui/icons-material';
import Link from 'next/link';

const rooms = [
  { 
    title: 'Habitación Estándar', 
    price: '$120', 
    period: '/noche',
    // Reemplaza esta URL con tu imagen real de habitación
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    features: ['WiFi gratis', 'TV 55"', 'Aire acondicionado'],
    description: 'Cómoda habitación con todas las comodidades necesarias para una estadía perfecta.',
    rating: 4.8
  },
  { 
    title: 'Habitación Estándar', 
    price: '$120', 
    period: '/noche',
    // Reemplaza esta URL con tu imagen real de habitación
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    features: ['WiFi gratis', 'TV 55"', 'Vista al mar'],
    description: 'Cómoda habitación con todas las comodidades necesarias para una estadía perfecta.',
    rating: 4.9
  },
  { 
    title: 'Habitación Estándar', 
    price: '$120', 
    period: '/noche',
    // Reemplaza esta URL con tu imagen real de habitación
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    features: ['WiFi gratis', 'Balcón privado', 'Jacuzzi'],
    description: 'Cómoda habitación con todas las comodidades necesarias para una estadía perfecta.',
    rating: 5.0
  },
];

export default function Rooms() {
  return (
    <section className="py-16 px-4" style={{ backgroundColor: 'rgba(100, 181, 246, 0.9)' }}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Nuestras Habitaciones
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={room.img}
                  alt={room.title}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-xl font-semibold text-gray-800">
                    {room.title}
                  </h4>
                  <div className="flex items-center gap-1">
                    <Star sx={{ color: '#ffd700', fontSize: 18 }} />
                    <span className="text-sm font-semibold text-gray-600">{room.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {room.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.features.map((feature, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-red-500 text-2xl font-bold">
                      {room.price}
                    </span>
                    <span className="text-gray-600 text-sm">
                      {room.period}
                    </span>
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
          ))}
        </div>
      </div>
    </section>
  );
}
