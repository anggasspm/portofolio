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
      {/* Ambient Luminous Refraction Backdrop (Pure CSS, 0% WebGL, 60 FPS) */}
      <div aria-hidden="true" className="ambient-canvas">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      {/* Floating Top Liquid Glass Capsule + v7o Morphing Liquid Droplet Side Dock */}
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

      {/* Floating Collapsible Liquid Glass Spotify Player — Tame Impala */}
      <MusicPlayer />
    </div>
  );
}
