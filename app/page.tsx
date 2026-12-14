import LiquidGlassFilter from '@/components/LiquidGlassFilter';
import KineticLightBackdrop from '@/components/KineticLightBackdrop';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import MusicPlayer from '@/components/MusicPlayer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#fafafa]">
      {/* Seamless Inward-Sampling RGB Optical Liquid Glass Refraction Filter */}
      <LiquidGlassFilter />

      {/* Slow Kinetic Architectural Studio Light Beams (Showcases Liquid Glass Live) */}
      <KineticLightBackdrop />

      {/* Single Floating Crystal Liquid Glass Top Navbar */}
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <About />
        <Skills />
      </main>

      <div className="relative z-10">
        <Contact />
      </div>

      {/* Fixed Bottom-Right Crystal Liquid Glass Spotify Player — Tame Impala */}
      <MusicPlayer />
    </div>
  );
}
