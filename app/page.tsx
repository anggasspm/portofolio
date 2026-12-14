import Navbar from '@/components/Navbar';
import Hero, { EditorialIntro } from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-canvas text-ink">
      <Navbar />
      <main>
        <Hero />
        <EditorialIntro />
        <Projects />
        <About />
      </main>
      <Contact />
    </div>
  );
}
