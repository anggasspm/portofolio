'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Cpu,
  Database,
  FileCode2,
  Globe,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { GlassReveal, LiquidGlassCard } from './MotionPrimitives';

const STACK_CARDS = [
  {
    name: 'Go 1.27',
    role: 'Concurrency · Net',
    level: '92%',
    pct: 92,
    tone: '#67d8ef',
    Icon: Server,
  },
  {
    name: 'TypeScript',
    role: 'Strict Full-Stack',
    level: '95%',
    pct: 95,
    tone: '#7bb4ff',
    Icon: FileCode2,
  },
  {
    name: 'Python / FastAPI',
    role: 'Hybrid RAG · SSE',
    level: '90%',
    pct: 90,
    tone: '#f5cd79',
    Icon: Terminal,
  },
  {
    name: 'Rust WASM',
    role: 'wasm-pack · Workers',
    level: '84%',
    pct: 84,
    tone: '#ff8a6b',
    Icon: Cpu,
  },
  {
    name: 'Next.js / React',
    role: 'App Router · 60 FPS',
    level: '94%',
    pct: 94,
    tone: '#e5e7eb',
    Icon: Globe,
  },
  {
    name: 'Postgres / SQLite',
    role: 'pgvector · WAL Mode',
    level: '88%',
    pct: 88,
    tone: '#8fb8ff',
    Icon: Database,
  },
  {
    name: 'Anti-SSRF & CSP',
    role: 'UU PDP · HMAC',
    level: '90%',
    pct: 90,
    tone: '#6ee7b7',
    Icon: ShieldCheck,
  },
  {
    name: 'AI Retrieval',
    role: 'BM25 + RRF Embeddings',
    level: '87%',
    pct: 87,
    tone: '#f5b8a8',
    Icon: Zap,
  },
];

export default function Skills() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFilled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-[1080px] scroll-mt-24 px-4 py-20 sm:px-8 md:pl-24 lg:px-12"
    >
      <GlassReveal className="mb-12 text-center">
        <div className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
          Core Technologies
        </div>
        <h2 className="glow-title mt-3 font-sans text-[clamp(30px,5vw,50px)] font-extralight tracking-[-0.035em] text-white">
          Technical <span className="accent-gradient-text font-light">Stack</span>
        </h2>
      </GlassReveal>

      {/* v7o-inspired 4-column Liquid Glass Language & Tool Grid */}
      <div ref={gridRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STACK_CARDS.map(({ name, role, level, pct, tone, Icon }, idx) => (
          <GlassReveal key={name} delayMs={idx * 55} yOffset={22}>
            <LiquidGlassCard className="group rounded-[22px] p-4">
              {/* Subtle tinted ambient corner aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-8 -top-12 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
                style={{ backgroundColor: tone }}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] border border-white/18 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                    <Icon className="h-4 w-4" style={{ color: tone }} />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[14.5px] font-normal text-white">{name}</div>
                    <div className="truncate font-mono text-[10px] text-white/50">{role}</div>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10.5px] text-white/55 tabular-nums">
                  {level}
                </span>
              </div>

              {/* Liquid luminous progress track */}
              <div className="relative z-10 mt-5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    width: filled ? `${pct}%` : '0%',
                    transitionDelay: `${idx * 65 + 120}ms`,
                    background: `linear-gradient(90deg, var(--accent-1), ${tone})`,
                    boxShadow: `0 0 14px ${tone}66`,
                  }}
                />
              </div>
            </LiquidGlassCard>
          </GlassReveal>
        ))}
      </div>
    </section>
  );
}
