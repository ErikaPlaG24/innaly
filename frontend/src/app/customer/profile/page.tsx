import GuestProfile from '@/components/Profile/GuestProfile';
import Header from '@/components/Home/Header';
import { Box } from '@mui/material';

export default function CustomerProfilePage() {
  // URL de imagen de hotel para el fondo (diferente a la del login)
  const backgroundImageUrl = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80';

  return (
    <main className="min-h-screen relative">
      {/* Imagen de fondo con degradado */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(33, 150, 243, 0.4), rgba(118, 75, 162, 0.6)), url('${backgroundImageUrl}')`,
          zIndex: 1
        }}
      />
      
      {/* Header fijo */}
      <div className="relative z-20">
        <Header />
      </div>
      
      {/* Contenido principal */}
      <div className="relative z-10 pt-20">
        <Box sx={{ py: 2 }}>
          <GuestProfile />
        </Box>
      </div>
    </main>
  );
}
