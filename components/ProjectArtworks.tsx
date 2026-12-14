'use client';

import { Expand, Lock } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';

interface ProjectPlateProps {
  project: ProjectItem;
  onInspectImage: (src: string, caption: string) => void;
}

/**
 * Clean monochrome browser showcase frame for all 4 real UI captures
 * (PulseGuard, DocAudit, ZeroUpload, and live GitBrief).
 */
export default function ProjectPlate({ project, onInspectImage }: ProjectPlateProps) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const resolvedSrc = `${basePath}${project.imagePath}`;

  return (
    <div className="overflow-hidden rounded-[14px] border border-white/12 bg-[#0d0d0f]">
      {/* Minimal Browser Chrome Bar */}
      <div className="flex h-8 items-center justify-between border-b border-white/10 bg-[#141417] px-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0a0a0b] px-2.5 py-0.5 font-mono text-[10px] text-white/60">
          <Lock className="h-2.5 w-2.5 text-white/40" />
          <span className="max-w-[170px] truncate">{project.urlLabel}</span>
        </div>

        <span
          className={`h-1.5 w-1.5 rounded-full ${
            project.liveUrl ? 'bg-[#22c55e]' : 'bg-white/30'
          }`}
        />
      </div>

      {/* Exact 16:9 Uncropped App Capture */}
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
          className="h-full w-full object-contain object-center transition-opacity duration-200 group-hover:opacity-95"
        />
        <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#060a14]/85 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.06em] text-white uppercase opacity-90 transition-opacity duration-200 sm:bottom-2.5 sm:right-2.5 sm:px-3 sm:text-[10px] sm:opacity-0 sm:group-hover:opacity-100">
          <Expand className="h-3 w-3" />
          Inspect
        </span>
      </button>
    </div>
  );
}
