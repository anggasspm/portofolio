import { Crosshair } from './ArchitecturalGrid';

const STACK_COLUMNS = [
  {
    code: '01',
    title: 'Systems & Backend',
    items: [
      { name: 'Go (Golang)', note: 'Concurrency · Net' },
      { name: 'Rust & WebAssembly', note: 'wasm-pack · Workers' },
      { name: 'Python & FastAPI', note: 'Async · SSE' },
      { name: 'Node.js & REST', note: 'APIs · Webhooks' },
    ],
  },
  {
    code: '02',
    title: 'Frontend & Craft',
    items: [
      { name: 'TypeScript', note: 'Strict Typing' },
      { name: 'Next.js & React', note: 'App Router · SSG' },
      { name: 'Tailwind CSS', note: 'Design Systems' },
      { name: 'SVG & Canvas 2D', note: '60 FPS Telemetry' },
    ],
  },
  {
    code: '03',
    title: 'Data, AI & Retrieval',
    items: [
      { name: 'Hybrid RAG (RRF)', note: 'BM25 + Vectors' },
      { name: 'PostgreSQL / pgvector', note: 'Relational + Vec' },
      { name: 'SQLite (WAL Mode)', note: 'Zero-Docker Local' },
      { name: 'PII Redaction & TTL', note: 'UU PDP Privacy' },
    ],
  },
  {
    code: '04',
    title: 'Security & Delivery',
    items: [
      { name: 'Dial-Time Anti-SSRF', note: 'DNS Rebinding' },
      { name: 'Strict CSP & HMAC', note: 'Browser & Webhook' },
      { name: 'Git & GitHub Actions', note: 'CI/CD Pipelines' },
      { name: 'Pytest · Vitest · Go Test', note: 'Automated QA' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative border-b border-line">
      <div className="relative mx-auto max-w-[1120px] border-x border-line">
        <Crosshair position="bottom-left" />
        <Crosshair position="bottom-right" />

        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-5 py-8 sm:px-10">
          <div>
            <div className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
              03 / Technical Stack
            </div>
            <h2 className="mt-2 font-display text-[clamp(26px,3.6vw,38px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
              Tools chosen for{' '}
              <span className="font-medium italic text-accent-soft">reliability &amp; speed.</span>
            </h2>
          </div>
          <p className="font-mono text-[12px] text-muted">
            Production-tested across Go, Python, Rust, and TypeScript
          </p>
        </div>

        {/* Unified 4-Column Architectural Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_COLUMNS.map((col, idx) => (
            <div
              key={col.code}
              className={`px-5 py-7 sm:px-7 ${
                idx < STACK_COLUMNS.length - 1 ? 'border-b border-line lg:border-b-0 lg:border-r' : ''
              } ${idx === 0 || idx === 2 ? 'sm:border-r sm:border-line' : ''} ${
                idx >= 2 ? 'sm:border-b-0' : ''
              }`}
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="font-mono text-[11px] font-medium text-ink">{col.title}</span>
                <span className="font-mono text-[10.5px] text-accent tabular-nums">
                  {col.code}
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {col.items.map((item) => (
                  <li key={item.name} className="flex flex-col">
                    <span className="text-[13.5px] font-medium text-ink">{item.name}</span>
                    <span className="font-mono text-[11px] text-subtle">{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
