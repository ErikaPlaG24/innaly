'use client'
import { Button } from '@mui/material';
import Link from 'next/link';
import BookingForm from '@/components/Home/BookingForm'

export default function Hero() {
  // CAMBIAR AQUÍ LA URL DE LA IMAGEN DE FONDO
  const backgroundImageUrl = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80';
  // Ejemplo de otra imagen: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
  
  return (
    <section className="relative text-white min-h-screen mt-8">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${backgroundImageUrl}')`,
          zIndex: 1
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 pt-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-4xl">
          Disfruta de una experiencia 
          <br />
          <span className="text-blue-300">inolvidable</span>
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl leading-relaxed">
          Relájate en nuestro hotel de lujo con las mejores comodidades
          <br />
          y servicios exclusivos para hacer de tu estadía algo especial
        </p>
        <Link href="/customer/rooms" passHref>
          <Button 
            variant="contained" 
            size="large"
            sx={{ 
              backgroundColor: '#1976d2',
              px: 4,
              py: 1.5,
              fontSize: '18px',
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: '8px',
              zIndex: 10,
              '&:hover': {
                backgroundColor: '#1565c0'
              }
            }}
          >
            Reservar ahora
          </Button>
        </Link>
      </div>
      <BookingForm />
    </section>
  );
}