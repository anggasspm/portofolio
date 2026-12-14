'use client';

import { Expand, Lock } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';

interface ProjectPlateProps {
  project: ProjectItem;
  onInspectImage: (src: string, caption: string) => void;
}

/**
 * Uniform macOS / Liquid Glass browser window frame for all 4 real UI captures
 * (PulseGuard, DocAudit, ZeroUpload, and live GitBrief).
 * Uses exact 16:9 framing with object-contain on each app's native canvas color
 * so navbars and edge controls are NEVER cropped or distorted.
 */
export default function ProjectPlate({ project, onInspectImage }: ProjectPlateProps) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const resolvedSrc = `${basePath}${project.imagePath}`;

  return (
    <div className="overflow-hidden rounded-[18px] border border-white/20 bg-black/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_14px_34px_rgba(0,0,0,0.38)]">
      {/* Sleek Translucent Browser Top Bar */}
      <div className="flex h-7 items-center justify-between border-b border-white/10 bg-white/[0.06] px-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/30 px-2.5 py-0.5 font-mono text-[9.5px] text-white/65">
          <Lock className="h-2.5 w-2.5 text-white/45" />
          <span className="max-w-[160px] truncate">{project.urlLabel}</span>
        </div>

        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: project.liveUrl ? '#34d399' : 'var(--accent-1)',
          }}
        />
      </div>

      {/* Uncropped 16:9 Crisp App Capture */}
      <button
        type="button"
        onClick={() => onInspectImage(resolvedSrc, `${project.title} — ${project.subtitle}`)}
        aria-label={`Inspect ${project.title} preview fullscreen`}
        style={{ backgroundColor: project.imageBg }}
        className="group relative block aspect-[16/9] w-full overflow-hidden text-left"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resolvedSrc}
          alt={`${project.title} real user interface`}
          loading="lazy"
          className="h-full w-full object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
        />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-white uppercase backdrop-blur-md opacity-0 transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
          <Expand className="h-3 w-3" />
          Inspect
        </span>
      </button>
    </div>
  );
}
