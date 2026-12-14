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
    <div className="relative min-h-screen bg-[#04070f] text-[#f4f7fc]">
      {/* Real Optical Liquid Glass SVG Filter (near-zero blur + live RGB dispersion) */}
      <LiquidGlassFilter />

      {/* Slowed-Down Molten Liquid-Chrome / Obsidian-Navy Fluid Surface (DgvtCc1t_Dc) */}
      <KineticLightBackdrop />

      {/* Single Floating Real Liquid Glass Top Navbar */}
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

      {/* Fixed Bottom-Right Real Liquid Glass Spotify Player — Tame Impala */}
      <MusicPlayer />
    </div>
  );
}
