'use client';

import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import type { ProjectId } from '@/data/projects';
import { ArchitecturalBackdrop } from './ArchitecturalGrid';
import Navbar from './Navbar';
import Hero from './Hero';
import Projects from './Projects';
import About from './About';
import Skills from './Skills';
import Contact from './Contact';
import TerminalFooter from './TerminalFooter';
import CommandPalette from './CommandPalette';

export default function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('anggasspm@gmail.com').catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-ink">
      <ArchitecturalBackdrop />

      <div className="relative z-10">
        <Navbar onOpenCommand={() => setCommandOpen(true)} />

        <main>
          <Hero
            onSelectProject={(id) => setActiveProjectId(id)}
            onOpenCommand={() => setCommandOpen(true)}
          />
          <Projects
            activeProjectId={activeProjectId}
            onSelectProject={(id) => setActiveProjectId(id)}
          />
          <About />
          <Skills />
          <Contact copied={copied} onCopyEmail={handleCopyEmail} />
        </main>

        <TerminalFooter onSelectProject={(id) => setActiveProjectId(id)} />
      </div>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(id) => setActiveProjectId(id)}
        onCopyEmail={handleCopyEmail}
      />

      {/* Minimal Copy Confirmation Toast */}
      {copied && (
        <div
          role="status"
          className="animate-modal-in fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-[9px] border border-line-strong bg-[#11141A] px-3.5 py-2 font-mono text-[12px] text-ink shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
        >
          <Check className="h-3.5 w-3.5 text-emerald-signal" />
          Copied anggasspm@gmail.com
        </div>
      )}
    </div>
  );
}
