'use client';

import { motion } from 'framer-motion';

const STACK_DOMAINS = [
  {
    index: '01',
    title: 'Systems & Backend',
    items: ['Go', 'Rust', 'WebAssembly', 'Python', 'FastAPI', 'Node.js'],
  },
  {
    index: '02',
    title: 'Frontend & Graphics',
    items: ['TypeScript', 'Next.js', 'React', 'Three.js / GLSL', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    index: '03',
    title: 'Data, AI & Retrieval',
    items: ['PostgreSQL', 'pgvector', 'SQLite', 'Prisma', 'Hybrid RAG (RRF)', 'SSE Streaming'],
  },
  {
    index: '04',
    title: 'Security & Delivery',
    items: ['Anti-SSRF Dialers', 'Strict CSP', 'UU PDP PII Scrub', 'Docker', 'GitHub Actions', 'Linux & Git'],
  },
];

const MARQUEE_ROW = [
  'Go 1.27',
  'Rust · Wasm',
  'TypeScript',
  'Next.js',
  'Python · FastAPI',
  'PostgreSQL · pgvector',
  'Three.js · GLSL',
  'Docker',
  'GitHub Actions',
  'Tailwind CSS',
  'Prisma',
  'Linux',
];

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-[1240px] px-[6vw] py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs tracking-[0.14em] text-gold tabular-nums">03</span>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-semibold tracking-[-0.025em] text-ink">
            Engineering Stack
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
          T-Shaped Depth · Production Tooling
        </p>
      </div>

      {/* Unified 4-Column Architectural Hairline Matrix */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="cosmic-card grid grid-cols-1 divide-y divide-line overflow-hidden rounded-[16px] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
      >
        {STACK_DOMAINS.map((group) => (
          <div key={group.title} className="p-6">
            <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.12em] text-gold uppercase">
              <span>{group.title}</span>
              <span className="text-muted/60 tabular-nums">{group.index}</span>
            </div>

            <ul className="mt-5 space-y-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 font-mono text-[13px] text-ink/90"
                >
                  <span className="h-1 w-1 rounded-full bg-gold/75" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>

      {/* Subtle Low-Contrast Kinetic Marquee Strip */}
      <div className="mt-6 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="animate-marquee">
          {[...MARQUEE_ROW, ...MARQUEE_ROW].map((label, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-[rgba(11,13,18,0.65)] px-4 py-1.5 font-mono text-[11.5px] text-muted transition-colors hover:border-gold/40 hover:text-gold-soft"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
