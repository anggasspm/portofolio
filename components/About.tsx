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
    <section id="about" className="relative mx-auto max-w-[1040px] px-4 py-12 sm:px-8 sm:py-20">
      <Reveal>
        <div data-scroll-anchor className="solid-panel rounded-[22px] p-5 sm:rounded-[24px] sm:p-10">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#98abc7] uppercase">
                About
              </div>
              <h2 className="mt-2 font-sans text-[clamp(25px,6.5vw,38px)] font-medium leading-[1.1] tracking-[-0.035em] text-[#f8fbff]">
                Systems reliability, clean craft.
              </h2>
              <p className="mt-4 text-[14.5px] font-normal leading-[1.72] text-[#c2d0e4] sm:mt-5 sm:text-[15px]">
                I care equally about what happens beneath the network boundary and how calm
                software feels on screen — from dial-time anti-SSRF hooks in Go and pre-storage UU
                PDP redactors in FastAPI to local Rust WebAssembly tools.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {MILESTONES.map(({ Icon, period, title, org, note }) => (
                <div
                  key={title}
                  className="flex items-start gap-3.5 rounded-[16px] border border-white/12 bg-[#060a14]/90 p-4 transition-colors hover:border-white/24 sm:gap-4 sm:p-5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border border-white/14 bg-[#0d1424] sm:h-10 sm:w-10 sm:rounded-[12px]">
                    <Icon className="h-4 w-4 text-[#dce7f6]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                      <h3 className="text-[15px] font-medium tracking-[-0.015em] text-[#f8fbff] sm:text-[15.5px]">
                        {title}
                      </h3>
                      <span className="font-mono text-[10.5px] text-[#98abc7] tabular-nums sm:text-[11px]">
                        {period}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] leading-snug text-[#d4e0f2] sm:text-[11.5px]">
                      {org.includes('·') ? (
                        <>
                          <span>{org.split('·')[0].trim()}</span>
                          <span className="mx-1.5 text-[#98abc7]">·</span>
                          <span className="whitespace-nowrap">{org.split('·')[1].trim()}</span>
                        </>
                      ) : (
                        org
                      )}
                    </div>
                    <p className="mt-2 text-[13.5px] font-normal leading-[1.62] text-[#bccbe0] sm:text-[14px]">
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
