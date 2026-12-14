'use client';

import { useCallback, useState } from 'react';
import CustomCursor from '@/components/CustomCursor';
import Loader from '@/components/Loader';
import ThreeScene from '@/components/ThreeScene';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import TerminalFooter from '@/components/TerminalFooter';

export default function Home() {
  const [, setLoaded] = useState(false);
  const handleLoaded = useCallback(() => setLoaded(true), []);

  return (
    <>
      <Loader onComplete={handleLoaded} />
      <CustomCursor />
      <ThreeScene />

      <div className="hero-scrim" aria-hidden="true" />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <TerminalFooter />
    </>
  );
}
