import Header from '@/components/Home/Header';
import Footer from '@/components/Home/Footer';
import FormularioSeleccionHabitacion from '@/components/SeleccionHabitacion/FormularioSeleccionHabitacion';

export default function SeleccionHabitacionPage() {
  return (
    <main className="min-h-screen">
      <Header />
      {/* Hero Section con imagen de fondo */}
      <section className="relative text-white min-h-screen mt-8">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
            zIndex: 1
          }}
        />
        <div className="relative z-10 pt-20">
          <FormularioSeleccionHabitacion />
        </div>
      </section>
      <Footer />
    </main>
  );
}
