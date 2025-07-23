import Header from '@/components/Home/Header'
import Hero from '@/components/Home/Hero'
import Services from '@/components/Home/Services'
import Rooms from '@/components/Home/Rooms'
import Testimonials from '@/components/Home/Testimonials'
import Footer from '@/components/Home/Footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Rooms />
      <Testimonials />
      <Footer />
    </main>
  );
}