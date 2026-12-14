import LiquidGlassFilter from '@/components/LiquidGlassFilter';
import Navbar from '@/components/Navbar';
import LiquidSideDock from '@/components/LiquidSideDock';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import MusicPlayer from '@/components/MusicPlayer';

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Static SVG Optical Bevel Refraction Filter for Liquid Glass */}
      <LiquidGlassFilter />

      {/* Ambient Luminous Refraction Backdrop + Fine Subtle Grid */}
      <div aria-hidden="true" className="ambient-canvas">
        <div className="ambient-grid" />
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      {/* Synchronized Floating Liquid Glass Top Capsule + Morphing Left Dock */}
      <Navbar />
      <LiquidSideDock />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <About />
        <Skills />
      </main>

      <div className="relative z-10">
        <Contact />
      </div>

      {/* Collapsible Currents Liquid Glass Spotify Player — Tame Impala */}
      <MusicPlayer />
    </div>
  );
}
