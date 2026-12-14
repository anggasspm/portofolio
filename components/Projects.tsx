'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Minus, Plus, X } from 'lucide-react';
import { PROJECTS, type ProjectId } from '@/data/projects';
import SpecimenPlate from './ProjectArtworks';
import { DrawRule, ScrollReveal, StampReveal } from './MotionPrimitives';

export default function Projects() {
  const [expandedId, setExpandedId] = useState<ProjectId | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const toggleNotes = (id: ProjectId) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="specimens"
      className="mx-auto max-w-[1360px] px-4 pb-20 pt-4 sm:px-8 md:pb-28 lg:px-12"
    >
      {/* Section Register Header */}
      <ScrollReveal>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-ink/20 pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[11.5px] font-semibold tracking-[0.1em] text-stamp uppercase">
              Section 01
            </span>
            <h2 className="text-[22px] font-medium tracking-[-0.025em] text-ink sm:text-[26px]">
              Selected Engineering Specimens
            </h2>
          </div>
          <span className="font-mono text-[11px] text-ink-muted tabular-nums">
            04 VERIFIED SYSTEMS · CLICK NOTES TO UNFOLD SPECS
          </span>
        </div>
      </ScrollReveal>

      {/* 4 Physical Specimen Sheets */}
      <div className="space-y-16 md:space-y-24">
        {PROJECTS.map((project, idx) => {
          const isOpen = expandedId === project.id;
          const reverseDesktop = idx % 2 === 1;

          return (
            <article
              key={project.id}
              id={`specimen-${project.id}`}
              className="scroll-mt-24 pt-1"
            >
              {/* Self-drawing 1.5px Ink Divider */}
              <DrawRule className="h-[1.5px] bg-ink" />

              {/* Specimen Top Header Line */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 pt-7 md:pb-8 md:pt-9">
                <ScrollReveal yOffset={16}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.1em] text-stamp">
                      {project.fig}
                    </span>
                    <span className="font-mono text-[11px] text-ink-faint tabular-nums">
                      / {project.year}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-[clamp(30px,4.4vw,52px)] font-medium leading-[1.02] tracking-[-0.038em] text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-ink-muted">{project.subtitle}</p>
                </ScrollReveal>

                {/* Tactile Landing Archival Red Rubber Stamp */}
                <StampReveal delayMs={200} className="pt-1">
                  <span className={`dossier-stamp ${project.stampTilt}`}>{project.stamp}</span>
                </StampReveal>
              </div>

              {/* Asymmetric 12-Col Specimen Body: Large Parallax UI Plate + Spec Ledger */}
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                {/* 7 cols: Large Framed UI Plate with internal depth parallax */}
                <ScrollReveal
                  delayMs={60}
                  yOffset={24}
                  className={`lg:col-span-7 ${reverseDesktop ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <SpecimenPlate
                    project={project}
                    onInspectImage={(src, caption) => setLightbox({ src, caption })}
                  />
                </ScrollReveal>

                {/* 5 cols: Printed Engineering Specification Column */}
                <ScrollReveal
                  delayMs={140}
                  yOffset={20}
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="text-[15.5px] leading-[1.68] text-ink/90">{project.summary}</p>

                  {/* Ruled Industrial Key-Value Spec Ledger */}
                  <dl className="mt-6 divide-y divide-ink/15 border-y border-ink/20">
                    {project.specs.map((spec) => (
                      <div
                        key={spec.key}
                        className="grid grid-cols-[100px_1fr] gap-3 py-2.5 text-[13px]"
                      >
                        <dt className="font-mono text-[10.5px] tracking-[0.1em] text-ink-faint uppercase">
                          {spec.key}
                        </dt>
                        <dd className="font-mono text-[12px] text-ink">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>

                  {/* Stack Plain Text Line */}
                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-ink-muted">
                    {project.stack.map((tech, i) => (
                      <span key={tech}>
                        {tech}
                        {i < project.stack.length - 1 ? ' ·' : ''}
                      </span>
                    ))}
                  </div>

                  {/* Tactile Controls Row */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleNotes(project.id)}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-[11.5px] font-medium tracking-[0.04em] transition-all active:scale-[0.98] ${
                        isOpen
                          ? 'border-ink bg-ink text-paper-sheet'
                          : 'border-ink bg-transparent text-ink hover:bg-ink hover:text-paper-sheet'
                      }`}
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      {isOpen ? 'Close Architecture Notes' : 'Read Architecture Notes'}
                    </button>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-stamp bg-stamp px-4 py-2.5 font-mono text-[11.5px] font-medium tracking-[0.04em] text-paper-sheet transition-all hover:opacity-90 active:scale-[0.98]"
                      >
                        Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ink-link px-2 py-2 font-mono text-[11.5px] text-ink-muted hover:text-ink"
                      >
                        GitHub
                        <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </ScrollReveal>
              </div>

              {/* Smooth CSS Grid Height Accordion for Inline Architecture Dossier Sheet */}
              <div
                className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? 'mt-8 grid-rows-[1fr] opacity-100'
                    : 'mt-0 grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border border-dashed border-ink/30 bg-paper-sheet p-5 sm:p-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                      <div className="lg:col-span-4 lg:border-r lg:border-ink/15 lg:pr-8">
                        <div className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-stamp uppercase">
                          Problem Statement
                        </div>
                        <p className="mt-3 text-[14.5px] leading-[1.72] text-ink/85">
                          {project.problem}
                        </p>
                      </div>

                      <div className="lg:col-span-8">
                        <div className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                          Key Engineering Decisions
                        </div>
                        <ol className="mt-3 space-y-3.5">
                          {project.decisions.map((decision, i) => (
                            <li
                              key={decision}
                              className="grid grid-cols-[26px_1fr] gap-2.5 text-[14.5px] leading-[1.68] text-ink/90"
                            >
                              <span className="font-mono text-[11.5px] font-semibold text-stamp tabular-nums">
                                0{i + 1}
                              </span>
                              <span>{decision}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Full-Resolution Image Plate Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interface preview inspection"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-[3px] sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-fade w-full max-w-[1160px] border border-paper/20 bg-paper p-3 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-4 font-mono text-[11px] text-ink-muted">
              <span className="truncate">{lightbox.caption}</span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="inline-flex shrink-0 items-center gap-1 border border-ink/20 px-2.5 py-1 text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <span>ESC</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="max-h-[78vh] w-full border border-ink/15 bg-white object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
