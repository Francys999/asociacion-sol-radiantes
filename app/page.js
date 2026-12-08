import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MissionVision from "@/components/MissionVision";
import WhatWeDo from "@/components/WhatWeDo";
import Benefits from "@/components/Benefits";
import Activities from "@/components/Activities";
import Gallery from "@/components/Gallery";
import Allies from "@/components/Allies";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Testimonios from "@/components/Testimonios";
import ProximosEventos from "@/components/ProximosEventos";
import MapaInteractivo from "@/components/MapaInteractivo";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <Hero />
      <About />
      <MissionVision />
      <WhatWeDo />
      <Benefits />
      <Activities />
      <ProximosEventos />
      <Testimonios />
      <Gallery />
      <Allies />
      <Contact />
      <MapaInteractivo />
      <Footer />
    </main>
  );
}
