'use client'
import { Email, Phone, LocationOn } from '@mui/icons-material';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Innaly</h3>
            <p className="text-blue-100 leading-relaxed mb-6">
              Ofrecemos la mejor experiencia hotelera con servicios de lujo y 
              atención personalizada para hacer de tu estadía algo verdaderamente especial.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <LocationOn sx={{ color: '#90caf9' }} />
                <span className="text-blue-100">
                  Av. Principal 123, Ciudad de México
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone sx={{ color: '#90caf9' }} />
                <span className="text-blue-100">
                  +52 55 1234 5678
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Email sx={{ color: '#90caf9' }} />
                <span className="text-blue-100">
                  contacto@innaly.com
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-blue-700 mt-8 pt-8 text-center">
          <p className="text-blue-200 text-sm">
            © 2025 Innaly Hotel. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
