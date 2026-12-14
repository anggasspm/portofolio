import { DrawRule, ScrollReveal, StampReveal } from './MotionPrimitives';

const RECORD_ROWS = [
  {
    period: '2024 — 2028',
    role: 'B.S. in Informatics',
    org: 'UPN Veteran Jakarta',
    classification: 'GPA 3.92 / 4.00',
    stamp: true,
    note: 'Coursework and independent systems engineering spanning distributed backends, applied AI retrieval, security, and interface architecture.',
  },
  {
    period: '2024 — PRESENT',
    role: 'UI/UX Designer',
    org: 'KSM Multimedia UPNVJ',
    classification: 'DESIGN SYSTEMS',
    stamp: false,
    note: 'Architected reusable component systems, interactive prototypes, and disciplined typography for student digital products.',
  },
  {
    period: '2025',
    role: 'Equipment & Logistics Staff',
    org: 'Sportavest UPNVJ',
    classification: 'OPERATIONS',
    stamp: false,
    note: 'Coordinated technical inventory, venue preparation, and operational execution under live event schedules.',
  },
];

const CAPABILITY_BLOCKS = [
  {
    roman: 'I.',
    title: 'Systems & Backend',
    items: 'Go 1.27 · Worker Pools · Dial-Time Anti-SSRF · PostgreSQL · SQLite WAL · REST & SSE',
    detail:
      'Building concurrent, memory-predictable backend services with transport-layer security guarantees and zero-Docker local ergonomics.',
  },
  {
    roman: 'II.',
    title: 'Applied AI & Privacy',
    items: 'Python · FastAPI · Hybrid RAG (BM25 + pgvector RRF) · UU PDP Redaction · Rust WASM',
    detail:
      'Designing verifiable document intelligence where PII is stripped before storage or processed 100% locally inside browser Web Workers.',
  },
  {
    roman: 'III.',
    title: 'Interface Engineering',
    items: 'TypeScript · Next.js · React · Tailwind CSS · Swiss Print Systems · 60 FPS Craft',
    detail:
      'Translating complex backend telemetry and privacy tools into calm, legible, high-contrast software that loads fast on any machine.',
  },
];

export default function About() {
  return (
    <>
      {/* Section 02 — Academic & Operational Service Record */}
      <section
        id="record"
        className="mx-auto max-w-[1360px] scroll-mt-24 px-4 pb-20 pt-6 sm:px-8 md:pb-24 lg:px-12"
      >
        <DrawRule className="h-[1.5px] bg-ink" />
        <div className="pt-7">
          <ScrollReveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-ink/20 pb-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11.5px] font-semibold tracking-[0.1em] text-stamp uppercase">
                  Section 02
                </span>
                <h2 className="text-[22px] font-medium tracking-[-0.025em] text-ink sm:text-[26px]">
                  Academic &amp; Operational Record
                </h2>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">
                I GUSTI BAGUS ANGGAS PUTRA MAHESWARA
              </span>
            </div>
          </ScrollReveal>

          {/* Printed Ledger Table */}
          <div className="divide-y divide-ink/15 border-b border-ink/20">
            {RECORD_ROWS.map((row, idx) => (
              <ScrollReveal key={row.role} delayMs={idx * 70} yOffset={16}>
                <div className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:items-start">
                  <div className="font-mono text-[11.5px] tracking-[0.06em] text-ink-faint tabular-nums lg:col-span-2">
                    {row.period}
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="text-[20px] font-medium tracking-[-0.02em] text-ink">
                      {row.role}
                    </h3>
                    <div className="mt-1 font-mono text-[12px] text-ink-muted">{row.org}</div>
                  </div>

                  <p className="text-[14.5px] leading-[1.68] text-ink/80 lg:col-span-4">
                    {row.note}
                  </p>

                  <div className="flex lg:col-span-2 lg:justify-end">
                    {row.stamp ? (
                      <StampReveal delayMs={180}>
                        <span className="dossier-stamp -rotate-1">{row.classification}</span>
                      </StampReveal>
                    ) : (
                      <span className="border border-ink/20 px-2.5 py-1 font-mono text-[10.5px] tracking-[0.1em] text-ink-muted uppercase">
                        {row.classification}
                      </span>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03 — Technical Capabilities Specification */}
      <section
        id="capabilities"
        className="mx-auto max-w-[1360px] scroll-mt-24 px-4 pb-24 pt-4 sm:px-8 md:pb-32 lg:px-12"
      >
        <DrawRule className="h-[1.5px] bg-ink" />
        <div className="pt-7">
          <ScrollReveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-ink/20 pb-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11.5px] font-semibold tracking-[0.1em] text-stamp uppercase">
                  Section 03
                </span>
                <h2 className="text-[22px] font-medium tracking-[-0.025em] text-ink sm:text-[26px]">
                  Technical Capabilities
                </h2>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">
                END-TO-END OWNERSHIP · ZERO BLOAT
              </span>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {CAPABILITY_BLOCKS.map((block, idx) => (
              <ScrollReveal key={block.roman} delayMs={idx * 90} yOffset={18}>
                <div className="border-t border-ink/20 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[12px] font-semibold text-stamp">
                      {block.roman}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[23px] font-medium tracking-[-0.025em] text-ink">
                    {block.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-ink-muted">{block.detail}</p>
                  <div className="mt-5 border-t border-ink/15 pt-3 font-mono text-[11px] leading-[1.7] text-ink/80">
                    {block.items}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
