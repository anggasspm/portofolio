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
import { Reveal } from './MotionPrimitives';

const STACK_CARDS = [
  { name: 'Go 1.27', role: 'Concurrency · Net', pct: 92, Icon: Server },
  { name: 'TypeScript', role: 'Strict Full-Stack', pct: 95, Icon: FileCode2 },
  { name: 'Python / FastAPI', role: 'Hybrid RAG · SSE', pct: 90, Icon: Terminal },
  { name: 'Rust WASM', role: 'wasm-pack · Workers', pct: 84, Icon: Cpu },
  { name: 'Next.js / React', role: 'App Router · SSG', pct: 94, Icon: Globe },
  { name: 'Postgres / SQLite', role: 'pgvector · WAL', pct: 88, Icon: Database },
  { name: 'Anti-SSRF & CSP', role: 'UU PDP · HMAC', pct: 90, Icon: ShieldCheck },
  { name: 'AI Retrieval', role: 'BM25 + RRF', pct: 87, Icon: Zap },
];

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-[1040px] px-4 py-16 sm:px-8 sm:py-20">
      <div data-scroll-anchor className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <div className="font-mono text-[11px] tracking-[0.14em] text-[#b8c8df] uppercase">
            Stack
          </div>
          <h2 className="mt-2 font-sans text-[clamp(28px,4.2vw,42px)] font-light tracking-[-0.03em] text-[#f4f7fc] drop-shadow-[0_2px_16px_rgba(3,5,12,0.75)]">
            Core Technologies
          </h2>
        </div>
        <p className="font-mono text-[11.5px] text-[#b8c8df]">
          Go · TypeScript · Python · Rust WebAssembly
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STACK_CARDS.map(({ name, role, pct, Icon }, idx) => (
          <Reveal key={name} delayMs={idx * 40}>
            <div className="solid-panel rounded-[18px] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/12 bg-[#0a0a0b]">
                    <Icon className="h-4 w-4 text-white/80" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-normal text-white">{name}</div>
                    <div className="truncate font-mono text-[10px] text-[#686870]">{role}</div>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10.5px] text-[#9a9aa2] tabular-nums">
                  {pct}%
                </span>
              </div>

              <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
