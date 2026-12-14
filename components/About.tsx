const EXPERIENCE = [
  {
    period: '2024 — 2028',
    title: 'B.S. in Informatics',
    place: 'UPN Veteran Jakarta',
    meta: 'GPA 3.92 / 4.00',
    note: 'Studying systems engineering, distributed backends, applied AI retrieval, and human-computer interaction.',
  },
  {
    period: '2024 — Present',
    title: 'UI/UX Designer',
    place: 'KSM Multimedia UPNVJ',
    meta: 'Design Systems',
    note: 'Designed modular interfaces, interactive prototypes, and disciplined visual systems for student digital products.',
  },
  {
    period: '2025',
    title: 'Equipment & Logistics Staff',
    place: 'Sportavest UPNVJ',
    meta: 'Operations',
    note: 'Managed technical inventory, venue setup, and operational coordination under live event deadlines.',
  },
];

const CAPABILITIES = [
  {
    num: '01',
    title: 'Systems & Backend',
    description:
      'Go concurrency workers, dial-time network security against SSRF and DNS rebinding, PostgreSQL, SQLite WAL, and resilient REST/SSE services.',
  },
  {
    num: '02',
    title: 'Applied AI & Privacy',
    description:
      'Python FastAPI pipelines, Hybrid RAG combining BM25 and pgvector via Reciprocal Rank Fusion, deterministic UU PDP PII redaction, and Rust WebAssembly.',
  },
  {
    num: '03',
    title: 'Interface Craft',
    description:
      'TypeScript, Next.js, and React focused on sharp typography, calm spacing, keyboard ergonomics, and instant 60fps interaction without heavy frameworks.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-ink/15 px-6 py-24 md:px-12 md:py-36 lg:px-16"
    >
      {/* Background & Timeline */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="text-[12px] tracking-[0.06em] text-ink-muted uppercase">Background</div>
          <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.72] text-ink-muted">
            I&apos;m <span className="text-ink">I Gusti Bagus Anggas Putra Maheswara</span>, an
            Informatics student based in Jakarta. I care equally about what runs behind the API
            boundary and how the product feels in the user&apos;s hands.
          </p>
        </div>

        <div className="border-t border-ink/15 lg:col-span-8 lg:border-t-0">
          {EXPERIENCE.map((item, idx) => (
            <div
              key={item.title}
              className={`grid grid-cols-1 gap-3 border-b border-ink/15 py-7 sm:grid-cols-12 sm:gap-6 ${
                idx === 0 ? 'lg:border-t lg:border-ink/15' : ''
              }`}
            >
              <div className="font-mono text-[12px] text-ink-faint tabular-nums sm:col-span-3">
                {item.period}
              </div>

              <div className="sm:col-span-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[19px] font-medium tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                    {item.meta}
                  </span>
                </div>
                <div className="mt-0.5 text-[14px] text-ink-muted">{item.place}</div>
                <p className="mt-3 max-w-[54ch] text-[14.5px] leading-[1.68] text-ink/75">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Capabilities — 3 Quiet Borderless Editorial Columns */}
      <div className="mt-24 md:mt-32">
        <div className="mb-10 text-[12px] tracking-[0.06em] text-ink-muted uppercase">
          I can help you with
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {CAPABILITIES.map((cap) => (
            <div key={cap.num} className="border-t border-ink/15 pt-6">
              <div className="font-mono text-[12px] text-ink-faint tabular-nums">{cap.num}</div>
              <h3 className="mt-5 text-[24px] font-medium tracking-[-0.025em] text-ink">
                {cap.title}
              </h3>
              <p className="mt-3.5 text-[14.5px] leading-[1.7] text-ink-muted">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
