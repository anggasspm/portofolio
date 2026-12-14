'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/projects';
import ProjectArtwork from './ProjectArtworks';

export default function Projects() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Smooth cursor-following floating preview reel (runs rAF ONLY while hovering list)
  const previewRef = useRef<HTMLDivElement>(null);
  const cursorBadgeRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const badgePos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number | null>(null);

  const isHovering = hoveredIdx !== null;

  useEffect(() => {
    if (!isHovering) {
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
      return;
    }

    const tick = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.14;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.14;

      badgePos.current.x += (targetPos.current.x - badgePos.current.x) * 0.22;
      badgePos.current.y += (targetPos.current.y - badgePos.current.y) * 0.22;

      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${currentPos.current.x - 195}px, ${currentPos.current.y - 135}px, 0)`;
      }
      if (cursorBadgeRef.current) {
        cursorBadgeRef.current.style.transform = `translate3d(${badgePos.current.x - 38}px, ${badgePos.current.y - 38}px, 0)`;
      }

      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
    return () => {
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [isHovering]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    targetPos.current = { x: e.clientX, y: e.clientY };
    if (!isHovering) {
      currentPos.current = { x: e.clientX, y: e.clientY };
      badgePos.current = { x: e.clientX, y: e.clientY };
    }
  };

  const activeIndex = hoveredIdx ?? 0;

  return (
    <section id="work" className="px-6 pb-24 pt-6 md:px-12 md:pb-36 lg:px-16">
      {/* Quiet Swiss Index Header */}
      <div className="mb-6 flex items-baseline justify-between text-[12px] tracking-[0.06em] text-ink-muted uppercase">
        <span>Selected Work</span>
        <span className="font-mono tabular-nums">(04)</span>
      </div>

      {/* Full-Bleed Typographic Index Rows */}
      <div
        onMouseMove={handleListMouseMove}
        onMouseLeave={() => setHoveredIdx(null)}
        className="border-t border-ink/15"
      >
        {PROJECTS.map((project, idx) => {
          const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
          const isActive = hoveredIdx === idx;

          return (
            <button
              key={project.id}
              type="button"
              onMouseEnter={(e) => {
                targetPos.current = { x: e.clientX, y: e.clientY };
                if (hoveredIdx === null) {
                  currentPos.current = { x: e.clientX, y: e.clientY };
                  badgePos.current = { x: e.clientX, y: e.clientY };
                }
                setHoveredIdx(idx);
              }}
              onClick={() => setSelectedProject(project)}
              className={`group block w-full border-b border-ink/15 py-9 text-left transition-opacity duration-300 md:py-12 ${
                isDimmed ? 'lg:opacity-30' : 'opacity-100'
              }`}
            >
              {/* Mobile / Tablet Inline Framed Preview */}
              <div className="mb-6 aspect-[16/10] w-full overflow-hidden rounded-[4px] lg:hidden">
                <ProjectArtwork id={project.id} matteBg={project.matteBg} />
              </div>

              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-baseline">
                {/* Colossal Neo-Grotesque Project Title */}
                <div
                  className={`flex items-baseline gap-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'lg:translate-x-5' : 'lg:translate-x-0'
                  }`}
                >
                  <span className="hidden font-mono text-[12px] text-ink-faint tabular-nums sm:inline">
                    {project.index}
                  </span>
                  <h2 className="text-[clamp(34px,6.2vw,88px)] font-normal leading-[1.02] tracking-[-0.04em] text-ink">
                    {project.title}
                  </h2>
                </div>

                {/* Right Role & Year */}
                <div
                  className={`flex items-baseline justify-between gap-8 text-[14px] text-ink-muted transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:justify-end ${
                    isActive ? 'lg:-translate-x-5' : 'lg:translate-x-0'
                  }`}
                >
                  <span>{project.role}</span>
                  <span className="font-mono text-[12px] text-ink-faint tabular-nums">
                    {project.year}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Desktop Floating Cursor-Following Editorial Preview Reel */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[270px] w-[390px] lg:block"
      >
        <div
          className={`h-full w-full overflow-hidden rounded-[4px] shadow-[0_30px_80px_rgba(20,20,19,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isHovering ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        >
          <div
            className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateY(-${activeIndex * 100}%)` }}
          >
            {PROJECTS.map((project) => (
              <div key={project.id} className="h-[270px] w-[390px]">
                <ProjectArtwork id={project.id} matteBg={project.matteBg} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Circular "View" Cursor Pill */}
      <div
        ref={cursorBadgeRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[76px] w-[76px] lg:block"
      >
        <div
          className={`flex h-full w-full items-center justify-center rounded-full bg-cobalt text-[13px] font-medium text-white transition-all duration-200 ease-out ${
            isHovering ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
        >
          View
        </div>
      </div>

      {/* Full-Height Warm Editorial Case Study Drawer */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
          className="animate-overlay-in fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-drawer-in flex h-full w-full max-w-[680px] flex-col overflow-y-auto bg-[#F4F3EF] text-ink shadow-[-24px_0_80px_rgba(20,20,19,0.2)]"
          >
            {/* Sticky Drawer Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/12 bg-[#F4F3EF]/95 px-6 py-5 backdrop-blur-sm sm:px-10">
              <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                Case Study {selectedProject.index} / 04
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted transition-colors hover:text-ink"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Case Study Body */}
            <div className="flex-1 px-6 py-9 sm:px-10 sm:py-12">
              <div className="text-[13px] text-ink-muted">{selectedProject.role}</div>
              <h3
                id="case-study-title"
                className="mt-2 text-[clamp(36px,5.5vw,56px)] font-medium leading-[1.02] tracking-[-0.04em] text-ink"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-5 text-[17px] leading-[1.6] text-ink/85">
                {selectedProject.summary}
              </p>

              {/* Framed Artwork Header */}
              <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-[4px]">
                <ProjectArtwork id={selectedProject.id} matteBg={selectedProject.matteBg} />
              </div>

              {/* Problem */}
              <div className="mt-10 border-t border-ink/12 pt-6">
                <div className="text-[12px] tracking-[0.06em] text-ink-muted uppercase">
                  Context
                </div>
                <p className="mt-3 text-[15px] leading-[1.72] text-ink/80">
                  {selectedProject.problem}
                </p>
              </div>

              {/* Architecture Decisions */}
              <div className="mt-9 border-t border-ink/12 pt-6">
                <div className="text-[12px] tracking-[0.06em] text-ink-muted uppercase">
                  Engineering Decisions
                </div>
                <ol className="mt-4 space-y-4">
                  {selectedProject.decisions.map((decision, i) => (
                    <li
                      key={decision}
                      className="grid grid-cols-[28px_1fr] gap-3 text-[14.5px] leading-[1.68] text-ink/85"
                    >
                      <span className="font-mono text-[12px] text-ink-faint tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Stack */}
              <div className="mt-9 border-t border-ink/12 pt-6">
                <div className="text-[12px] tracking-[0.06em] text-ink-muted uppercase">
                  Built With
                </div>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-ink">
                  {selectedProject.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-ink/12 pt-8">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-stone-canvas transition-colors hover:bg-cobalt hover:text-white"
                  >
                    Visit live site
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3 text-[14px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-stone-canvas"
                >
                  GitHub profile
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
