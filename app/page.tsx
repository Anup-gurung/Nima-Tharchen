import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import AcademicJourney from '@/components/AcademicJourney';
import Experience from '@/components/Experience';
import TeachingPhilosophy from '@/components/TeachingPhilosophy';
import CurrentRole from '@/components/CurrentRole';
import CareerStatement from '@/components/CareerStatement';
import SportsInterests from '@/components/SportsInterests';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import EditorialCursor from '@/components/EditorialCursor';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1A211D]">
      <EditorialCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <AcademicJourney />
        <Experience />
        <TeachingPhilosophy />
        <CurrentRole />
        <CareerStatement />
        <SportsInterests />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
