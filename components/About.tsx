import { Compass, GraduationCap, Palette } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const MILESTONES = [
  {
    Icon: GraduationCap,
    period: '2024 — 2028',
    title: 'B.S. in Informatics',
    org: 'UPN Veteran Jakarta · GPA 3.92 / 4.00',
    note: 'Distributed backend architecture, applied AI retrieval, security engineering, and interface craft.',
  },
  {
    Icon: Palette,
    period: '2024 — Present',
    title: 'UI/UX Designer',
    org: 'KSM Multimedia UPNVJ',
    note: 'Designed scalable component systems, interactive prototypes, and disciplined typography for student digital products.',
  },
  {
    Icon: Compass,
    period: '2025',
    title: 'Equipment & Logistics Staff',
    org: 'Sportavest UPNVJ',
    note: 'Coordinated technical readiness, venue equipment, and logistics execution under live event schedules.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1040px] px-4 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <div data-scroll-anchor className="solid-panel rounded-[24px] p-7 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#98abc7] uppercase">
                About
              </div>
              <h2 className="mt-2 font-sans text-[clamp(26px,3.8vw,38px)] font-medium leading-[1.1] tracking-[-0.035em] text-[#f8fbff]">
                Systems reliability, clean craft.
              </h2>
              <p className="mt-5 text-[15px] font-normal leading-[1.74] text-[#c2d0e4]">
                I care equally about what happens beneath the network boundary and how calm
                software feels on screen — from dial-time anti-SSRF hooks in Go and pre-storage UU
                PDP redactors in FastAPI to local Rust WebAssembly tools.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {MILESTONES.map(({ Icon, period, title, org, note }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-[16px] border border-white/12 bg-[#060a14]/90 p-4 transition-colors hover:border-white/24 sm:p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-white/14 bg-[#0d1424]">
                    <Icon className="h-4 w-4 text-[#dce7f6]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[15.5px] font-medium tracking-[-0.015em] text-[#f8fbff]">
                        {title}
                      </h3>
                      <span className="font-mono text-[11px] text-[#98abc7] tabular-nums">
                        {period}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[11.5px] text-[#d4e0f2]">{org}</div>
                    <p className="mt-2 text-[14px] font-normal leading-[1.64] text-[#bccbe0]">
                      {note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
