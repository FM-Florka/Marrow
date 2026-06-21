import Navigation from "@/components/barber/Navigation";
import Hero from "@/components/barber/Hero";
import Philosophy from "@/components/barber/Philosophy";
import Services from "@/components/barber/Services";
import Gallery from "@/components/barber/Gallery";
import Team from "@/components/barber/Team";
import Testimonials from "@/components/barber/Testimonials";
import Booking from "@/components/barber/Booking";
import Footer from "@/components/barber/Footer";

export default function Home() {
  return (
    <main className="bg-marrow min-h-screen">
      <Navigation />
      <Hero />
      <Philosophy />
      <Services />
      <Gallery />
      <Team />
      <Testimonials />
      <Booking />
      <Footer />
    </main>
  );
}