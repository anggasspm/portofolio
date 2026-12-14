import { Crosshair } from './ArchitecturalGrid';

const PRINCIPLES = [
  {
    code: '01',
    title: 'Security at the transport layer',
    desc: 'Defense belongs in code, not slide decks — dial-time IP validation against DNS rebinding, strict CSP, and least-privilege defaults.',
  },
  {
    code: '02',
    title: 'Privacy by architecture',
    desc: 'Sensitive data should be redacted before storage (UU PDP) or never leave the user’s browser at all via local Rust WebAssembly.',
  },
  {
    code: '03',
    title: 'Instant, tactile interfaces',
    desc: 'Zero bloat, sharp typography, hairline clarity, and sub-frame feedback so engineering tools feel fast on every device.',
  },
];

const TIMELINE = [
  {
    period: '2024 — 2028',
    role: 'B.S. in Informatics',
    org: 'UPN Veteran Jakarta · GPA 3.92 / 4.00',
    detail:
      'Focused on distributed backend systems, applied AI retrieval pipelines, software security, and human-centered interface engineering.',
    tag: 'Education',
  },
  {
    period: '2024 — Present',
    role: 'UI/UX Designer',
    org: 'KSM Multimedia UPNVJ',
    detail:
      'Crafted interactive prototypes, scalable design systems, and crisp developer-grade visual hierarchies for student digital products.',
    tag: 'Design Systems',
  },
  {
    period: '2025',
    role: 'Equipment & Logistics Staff',
    org: 'Sportavest UPNVJ',
    detail:
      'Coordinated operational inventory, technical readiness, and venue execution under tight live-event schedules.',
    tag: 'Operations',
  },
];

export default function About() {
  return (
    <section id="about" className="relative border-b border-line">
      <div className="relative mx-auto max-w-[1120px] border-x border-line">
        <Crosshair position="bottom-left" />
        <Crosshair position="bottom-right" />

        {/* Section Header Band */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-5 py-8 sm:px-10">
          <div>
            <div className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
              02 / Profile &amp; Engineering Philosophy
            </div>
            <h2 className="mt-2 font-display text-[clamp(26px,3.6vw,38px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
              Full-stack clarity,{' '}
              <span className="font-medium italic text-accent-soft">systems discipline.</span>
            </h2>
          </div>
          <p className="max-w-[42ch] font-mono text-[12px] text-muted">
            I Gusti Bagus Anggas Putra Maheswara · Jakarta, Indonesia
          </p>
        </div>

        {/* Unified 2-Column Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Narrative + 3 Principles */}
          <div className="border-b border-line px-5 py-9 sm:px-10 lg:col-span-6 lg:border-b-0 lg:border-r">
            <p className="text-[15px] leading-[1.78] text-muted">
              I bridge <span className="text-ink">backend reliability</span> and{' '}
              <span className="text-ink">design engineering</span>. Whether writing bounded Go
              concurrency workers, deterministic PII redactors in FastAPI, or compiling Rust image
              processors to WebAssembly, I optimize for verifiable correctness and zero-friction UX.
            </p>

            <div className="mt-8 divide-y divide-line border-t border-line">
              {PRINCIPLES.map((item) => (
                <div key={item.code} className="flex gap-4 py-4">
                  <span className="shrink-0 pt-0.5 font-mono text-[11px] text-accent tabular-nums">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.6] text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Education & Experience Timeline */}
          <div className="divide-y divide-line bg-surface/30 lg:col-span-6">
            {TIMELINE.map((item) => (
              <div key={item.role} className="px-5 py-7 sm:px-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.06em] text-accent tabular-nums">
                    {item.period}
                  </span>
                  <span className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-subtle uppercase">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-2.5 text-[16px] font-semibold tracking-[-0.015em] text-ink">
                  {item.role}
                </h3>
                <div className="mt-0.5 font-mono text-[12px] text-muted">{item.org}</div>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
