'use client'
import { Restaurant, Spa, Pool, Wifi } from '@mui/icons-material';

const services = [
  { 
    icon: <Restaurant sx={{ fontSize: 48, color: '#1976d2' }} />, 
    title: 'Restaurante Gourmet', 
    description: 'Disfruta de nuestra exquisita oferta culinaria preparada por chefs internacionales con los mejores ingredientes.' 
  },
  { 
    icon: <Spa sx={{ fontSize: 48, color: '#1976d2' }} />, 
    title: 'Spa & Bienestar', 
    description: 'Relájate con nuestros masajes y tratamientos spa para cuerpo y mente.' 
  },
  { 
    icon: <Pool sx={{ fontSize: 48, color: '#1976d2' }} />, 
    title: 'Piscina Infinity', 
    description: 'Nuestra espectacular piscina con vistas infinitas al atardecer y relajantes áreas.' 
  },
  { 
    icon: <Wifi sx={{ fontSize: 48, color: '#1976d2' }} />, 
    title: 'WiFi de alta velocidad', 
    description: 'Conéctate a internet gratis en todo el hotel con nuestra red ultra rápida.' 
  },
];

export default function Services() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Nuestros Servicios
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-center mb-4">
                {service.icon}
              </div>
              <h4 className="text-lg font-bold mb-3 text-gray-800">
                {service.title}
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
