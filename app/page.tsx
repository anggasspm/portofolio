import LiquidGlassFilter from '@/components/LiquidGlassFilter';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import MusicPlayer from '@/components/MusicPlayer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0b] text-[#fafafa]">
      {/* Mathematical Snell-law RGB Chromatic Liquid Glass SVG Refraction Filter */}
      <LiquidGlassFilter />

      {/* Solid Dark Monochrome Hairline Grid (Zero Gradients) */}
      <div aria-hidden="true" className="arch-grid-bg" />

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
