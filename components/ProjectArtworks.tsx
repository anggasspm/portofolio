'use client';

import { Expand } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { ParallaxBox } from './MotionPrimitives';

function CropMark({ corner }: { corner: 'tl' | 'tr' | 'bl' | 'br' }) {
  const pos =
    corner === 'tl'
      ? 'left-1.5 top-1.5'
      : corner === 'tr'
        ? 'right-1.5 top-1.5'
        : corner === 'bl'
          ? 'bottom-1.5 left-1.5'
          : 'bottom-1.5 right-1.5';

  return (
    <svg
      aria-hidden="true"
      width="7"
      height="7"
      viewBox="0 0 7 7"
      className={`pointer-events-none absolute text-ink/30 ${pos}`}
    >
      <path d="M3.5 0V7M0 3.5H7" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * Clean 16:9 studio UI plate for GitBrief matching the exact light-studio visual
 * cohesion of the PulseGuard, DocAudit, and ZeroUpload interface captures.
 */
function GitBriefStudioPlate() {
  return (
    <div className="flex aspect-[16/9] w-full flex-col justify-between overflow-hidden bg-[#FAF9F7] text-[#151412]">
      {/* Clean top app bar */}
      <div className="flex items-center justify-between border-b border-[#151412]/10 bg-white px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-[4px] bg-[#151412] font-mono text-[10px] font-bold text-white">
            G
          </span>
          <span className="text-[12.5px] font-semibold tracking-[-0.02em]">GitBrief</span>
          <span className="hidden font-mono text-[10px] text-[#7A7770] sm:inline">
            / anggasspm / core-api
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded border border-emerald-700/25 bg-emerald-50 px-2 py-0.5 text-emerald-800">
            LIVE · VERCEL
          </span>
        </div>
      </div>

      {/* Main studio body */}
      <div className="grid flex-1 grid-cols-12 gap-3 p-4 sm:gap-4 sm:p-6">
        <div className="col-span-7 flex flex-col justify-between rounded-[6px] border border-[#151412]/10 bg-white p-3.5 sm:p-4">
          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] text-[#6E6B64]">
              <span>PULL REQUEST #142</span>
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-800">
                RISK 18/100 · LOW
              </span>
            </div>
            <div className="mt-1.5 text-[13px] font-semibold tracking-[-0.02em] text-[#151412] sm:text-[15px]">
              feat(auth): rotate JWT signing keys with grace window
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between font-mono text-[9.5px] tabular-nums">
                <span className="text-[#6E6B64]">6 files touched</span>
                <span className="space-x-2">
                  <span className="text-emerald-700">+184</span>
                  <span className="text-red-700">-42</span>
                </span>
              </div>
              <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-[#151412]/10">
                <div className="w-[78%] bg-emerald-600" />
                <div className="w-[22%] bg-red-500" />
              </div>
            </div>
          </div>

          <div className="mt-3 space-y-1.5 border-t border-[#151412]/10 pt-2.5 text-[10.5px] text-[#4C4A44] sm:text-[11px]">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
              <span className="truncate">Zero breaking REST response schema changes</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
              <span className="truncate">Token TTL tightened 24h → 12h (verified)</span>
            </div>
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-[6px] border border-[#151412]/10 bg-white p-3.5 sm:p-4">
          <div>
            <div className="font-mono text-[9.5px] tracking-[0.06em] text-[#6E6B64] uppercase">
              Architecture Map
            </div>
            <div className="mt-2.5 space-y-1.5 font-mono text-[10px]">
              <div className="flex items-center justify-between rounded bg-[#F5F3EE] px-2 py-1">
                <span>src/auth/jwt.ts</span>
                <span className="text-amber-700">MOD</span>
              </div>
              <div className="flex items-center justify-between rounded bg-[#F5F3EE] px-2 py-1">
                <span>src/auth/jwks.ts</span>
                <span className="text-emerald-700">NEW</span>
              </div>
              <div className="flex items-center justify-between rounded bg-[#F5F3EE] px-2 py-1">
                <span>tests/auth.spec.ts</span>
                <span className="text-emerald-700">+92</span>
              </div>
            </div>
          </div>
          <div className="mt-2 border-t border-[#151412]/10 pt-2 font-mono text-[9px] text-[#7A7770]">
            gitbriefs.vercel.app · Auto-Brief
          </div>
        </div>
      </div>
    </div>
  );
}

interface SpecimenPlateProps {
  project: ProjectItem;
  onInspectImage?: (src: string, caption: string) => void;
}

export default function SpecimenPlate({ project, onInspectImage }: SpecimenPlateProps) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const resolvedSrc = project.imagePath ? `${basePath}${project.imagePath}` : null;

  return (
    <figure className="group/plate relative border border-ink/20 bg-paper-matte p-3.5 transition-shadow duration-500 hover:shadow-[0_18px_44px_-16px_rgba(21,20,18,0.16)] sm:p-5">
      <CropMark corner="tl" />
      <CropMark corner="tr" />
      <CropMark corner="bl" />
      <CropMark corner="br" />

      {resolvedSrc ? (
        <button
          type="button"
          onClick={() =>
            onInspectImage?.(
              resolvedSrc,
              `${project.plateCode} — ${project.title}: ${project.plateCaption}`,
            )
          }
          aria-label={`Inspect ${project.title} interface fullscreen`}
          className="group relative block w-full overflow-hidden border border-ink/15 bg-white text-left shadow-[0_12px_30px_rgba(21,20,18,0.08)]"
        >
          {/* Smooth scroll-linked internal depth parallax */}
          <ParallaxBox speed={16} scale={1.07}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolvedSrc}
              alt={`${project.title} user interface preview`}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
          </ParallaxBox>

          <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-paper/85 px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-ink uppercase backdrop-blur-md opacity-0 transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
            <Expand className="h-3 w-3 text-stamp" />
            Inspect
          </span>
        </button>
      ) : (
        <div className="overflow-hidden border border-ink/15 bg-white shadow-[0_12px_30px_rgba(21,20,18,0.08)]">
          <ParallaxBox speed={12} scale={1.04}>
            <GitBriefStudioPlate />
          </ParallaxBox>
        </div>
      )}

      {/* Printed Archival Plate Caption Bar */}
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10.5px] text-ink-muted">
        <span>
          <strong className="font-semibold text-stamp">{project.plateCode}</strong> —{' '}
          {project.plateCaption}
        </span>
        <span className="text-ink-faint tabular-nums">{project.year}</span>
      </figcaption>
    </figure>
  );
}
