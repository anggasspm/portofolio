'use client';

import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';

export default function Hero() {
  const titleParallaxRef = useRef<HTMLDivElement>(null);

  // Subtle GPU cover title parallax on initial scroll (runs only near top of page)
  useEffect(() => {
    const el = titleParallaxRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, 520);
        const shift = y * 0.14;
        const opacity = Math.max(0.25, 1 - y / 620);
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        el.style.opacity = opacity.toFixed(3);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      className="mx-auto max-w-[1360px] px-4 pb-16 pt-24 sm:px-8 md:pb-24 md:pt-28 lg:px-12"
    >
      {/* Printed Specification Ledger Header (4-cell top form strip) */}
      <div
        style={{ animationDelay: '60ms' }}
        className="animate-hero-fade grid grid-cols-2 border-y-[1.5px] border-ink text-[12px] lg:grid-cols-4"
      >
        <div className="border-b border-r border-ink/15 px-3 py-3 sm:px-4 lg:border-b-0">
          <div className="font-mono text-[10px] tracking-[0.12em] text-ink-faint uppercase">
            Subject
          </div>
          <div className="mt-1 font-medium text-ink">Full-Stack &amp; Systems Engineer</div>
        </div>

        <div className="border-b border-ink/15 px-3 py-3 sm:px-4 lg:border-b-0 lg:border-r">
          <div className="font-mono text-[10px] tracking-[0.12em] text-ink-faint uppercase">
            Institution
          </div>
          <div className="mt-1 font-medium text-ink tabular-nums">
            UPN Veteran Jakarta · GPA 3.92
          </div>
        </div>

        <div className="border-r border-ink/15 px-3 py-3 sm:px-4">
          <div className="font-mono text-[10px] tracking-[0.12em] text-ink-faint uppercase">
            Primary Languages
          </div>
          <div className="mt-1 font-mono text-[12px] text-ink">Go · TypeScript · Python · Rust</div>
        </div>

        <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-4">
          <div>
            <div className="font-mono text-[10px] tracking-[0.12em] text-ink-faint uppercase">
              Status
            </div>
            <div className="mt-1 text-[12px] text-ink-muted">Jakarta, ID</div>
          </div>
          <span
            style={{ animationDelay: '340ms' }}
            className="animate-stamp-land dossier-stamp -rotate-2 shrink-0"
          >
            Open for Roles
          </span>
        </div>
      </div>

      {/* Main Monumental Cover Sheet Typography with Masked Curtain Reveal + Scroll Parallax */}
      <div className="pt-12 md:pt-16">
        <div
          style={{ animationDelay: '120ms' }}
          className="animate-hero-fade flex flex-wrap items-baseline justify-between gap-4 font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase"
        >
          <span>Technical Portfolio &amp; System Specifications</span>
          <span className="text-stamp">Rev. 2026 / 04 Shipped Systems</span>
        </div>

        <div ref={titleParallaxRef} className="mt-4 will-change-transform">
          <h1 className="overflow-hidden pb-2 font-sans text-[clamp(52px,11.6vw,176px)] font-medium leading-[0.9] tracking-[-0.05em] text-ink">
            <span
              style={{ animationDelay: '150ms' }}
              className="animate-hero-curtain block"
            >
              Anggas Putra
            </span>
          </h1>
        </div>

        {/* Asymmetric Abstract & Specimen Index Strip */}
        <div
          style={{ animationDelay: '280ms' }}
          className="animate-hero-fade mt-10 grid grid-cols-1 gap-10 border-t border-ink/20 pt-8 md:mt-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="font-mono text-[10.5px] tracking-[0.12em] text-ink-faint uppercase">
              Abstract — I Gusti Bagus Anggas Putra Maheswara
            </div>
            <p className="mt-3 max-w-[54ch] text-[16.5px] leading-[1.65] tracking-[-0.01em] text-ink sm:text-[18px]">
              Engineering dossier documenting four production software systems — built from first
              principles across dial-time anti-SSRF telemetry, UU PDP Hybrid RAG document auditing,
              and 100% browser-local Rust WebAssembly tools.
            </p>
          </div>

          {/* Direct Printed Contents Table */}
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.12em] text-ink-faint uppercase">
              <span>Enclosed Specimens</span>
              <span>Jump ↓</span>
            </div>
            <div className="mt-2.5 divide-y divide-ink/15 border-y border-ink/15">
              {PROJECTS.map((project) => (
                <a
                  key={project.id}
                  href={`#specimen-${project.id}`}
                  className="group flex items-center justify-between gap-3 py-2.5 text-[13.5px] transition-colors hover:text-stamp"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] font-medium text-stamp tabular-nums">
                      {project.fig}
                    </span>
                    <span className="font-medium text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:text-stamp">
                      {project.title}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <span className="hidden sm:inline">{project.stamp}</span>
                    <ArrowDownRight className="h-3.5 w-3.5 text-ink-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-stamp" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
