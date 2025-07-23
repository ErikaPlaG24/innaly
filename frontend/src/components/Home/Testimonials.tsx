'use client'
import { Star } from '@mui/icons-material';

const testimonials = [
  {
    text: 'Excelente servicio y atención. Las habitaciones son muy cómodas y el personal siempre dispuesto a ayudar. Sin duda regresaremos.',
    author: 'María González',
    rating: 5,
    avatar: 'MG'
  },
  {
    text: 'Las instalaciones son de primera calidad y el spa es una maravilla. La experiencia fue increíble desde el primer momento.',
    author: 'Carlos Rodríguez', 
    rating: 5,
    avatar: 'CR'
  },
  {
    text: 'Reservamos nuestro viaje de aniversario aquí y fue una experiencia inolvidable. Recomendamos este hotel 100%.',
    author: 'Ana y Pedro López',
    rating: 5,
    avatar: 'AL'
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Lo que dicen nuestros clientes
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-center mb-4">
                <span className="text-4xl text-blue-600">"</span>
              </div>
              
              <p className="text-gray-700 mb-4 leading-relaxed text-center italic">
                {testimonial.text}
              </p>
              
              <div className="flex justify-center mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} sx={{ color: '#ffd700', fontSize: 20 }} />
                ))}
              </div>
              
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.avatar}
                </div>
                <span className="font-semibold text-gray-800">
                  {testimonial.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
