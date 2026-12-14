'use client';

import { Expand } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { ParallaxBox } from './MotionPrimitives';

/**
 * Crisp 16:9 dark-glass UI plate for GitBrief matching the visual polish
 * of PulseGuard, DocAudit, and ZeroUpload showcase captures.
 */
function GitBriefShowcasePlate() {
  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[#101116] text-white">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] bg-white font-mono text-[10px] font-bold text-[#0c0d11]">
            G
          </span>
          <span className="text-[12px] font-medium tracking-[-0.01em]">GitBrief</span>
          <span className="hidden font-mono text-[10px] text-white/45 sm:inline">
            / anggasspm / core-api
          </span>
        </div>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9.5px] text-emerald-300">
          LIVE · VERCEL
        </span>
      </div>

      <div className="grid flex-1 grid-cols-12 gap-3 p-4">
        <div className="col-span-7 flex flex-col justify-between rounded-[12px] border border-white/10 bg-white/[0.04] p-3.5">
          <div>
            <div className="flex items-center justify-between font-mono text-[9px] text-white/50">
              <span>PR #142</span>
              <span className="text-emerald-300">RISK 18/100 · LOW</span>
            </div>
            <div className="mt-1.5 text-[12.5px] font-normal leading-snug text-white">
              feat(auth): rotate JWT signing keys with grace window
            </div>

            <div className="mt-3">
              <div className="flex justify-between font-mono text-[9px] text-white/55 tabular-nums">
                <span>6 files</span>
                <span>
                  <span className="text-emerald-300">+184</span>{' '}
                  <span className="text-rose-300">-42</span>
                </span>
              </div>
              <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="w-[78%] bg-emerald-400" />
                <div className="w-[22%] bg-rose-400" />
              </div>
            </div>
          </div>

          <div className="mt-2.5 space-y-1 border-t border-white/10 pt-2 text-[10px] text-white/65">
            <div className="truncate">• Zero breaking API contract drift</div>
            <div className="truncate">• Token TTL tightened 24h → 12h</div>
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-[12px] border border-white/10 bg-white/[0.04] p-3.5">
          <div>
            <div className="font-mono text-[9px] tracking-[0.08em] text-white/45 uppercase">
              Repo Map
            </div>
            <div className="mt-2 space-y-1.5 font-mono text-[9.5px]">
              <div className="flex justify-between rounded bg-white/[0.05] px-2 py-1 text-white/80">
                <span className="truncate">auth/jwt.ts</span>
                <span className="text-amber-300">M</span>
              </div>
              <div className="flex justify-between rounded bg-white/[0.05] px-2 py-1 text-white/80">
                <span className="truncate">auth/jwks.ts</span>
                <span className="text-emerald-300">A</span>
              </div>
              <div className="flex justify-between rounded bg-white/[0.05] px-2 py-1 text-white/80">
                <span className="truncate">auth.spec.ts</span>
                <span className="text-emerald-300">+92</span>
              </div>
            </div>
          </div>
          <div className="font-mono text-[9px] text-white/45">gitbriefs.vercel.app</div>
        </div>
      </div>
    </div>
  );
}

interface ProjectPlateProps {
  project: ProjectItem;
  onInspectImage?: (src: string, caption: string) => void;
}

export default function ProjectPlate({ project, onInspectImage }: ProjectPlateProps) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const resolvedSrc = project.imagePath ? `${basePath}${project.imagePath}` : null;

  return (
    <div className="relative overflow-hidden rounded-[18px] border border-white/15 bg-black/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
      {resolvedSrc ? (
        <button
          type="button"
          onClick={() => onInspectImage?.(resolvedSrc, `${project.title} — ${project.plateCaption}`)}
          aria-label={`Inspect ${project.title} preview fullscreen`}
          className="group relative block w-full overflow-hidden text-left"
        >
          <ParallaxBox speed={14} scale={1.07}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolvedSrc}
              alt={`${project.title} interface showcase`}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </ParallaxBox>
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/65 px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-white uppercase backdrop-blur-md opacity-0 transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
            <Expand className="h-3 w-3" />
            Zoom
          </span>
        </button>
      ) : (
        <ParallaxBox speed={10} scale={1.04}>
          <GitBriefShowcasePlate />
        </ParallaxBox>
      )}
    </div>
  );
}
