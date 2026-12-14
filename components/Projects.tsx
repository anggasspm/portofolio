'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, Shield, X } from 'lucide-react';

interface ProjectItem {
  num: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  metrics: string[];
  stack: string[];
  architectureNotes: string[];
  liveUrl?: string;
  repoUrl: string;
}

const PROJECTS: ProjectItem[] = [
  {
    num: '01',
    category: 'Go · Backend & Observability',
    title: 'PulseGuard',
    tagline: 'Concurrent API Uptime Telemetry & Anti-SSRF Incident Engine',
    description:
      'Production-grade HTTP monitoring platform with bounded Go goroutine worker pools, p50/p95/p99 latency aggregation, 90-day uptime strips, webhook alerting, and a Public Status Page.',
    metrics: ['Dial-Time Anti-SSRF', '4ms Overview API', '90-Day Telemetry'],
    stack: ['Go', 'Next.js', 'TypeScript', 'PostgreSQL', 'SQLite', 'Docker'],
    architectureNotes: [
      'Two-layer SSRF defense (pkg/ssrf): blocks loopback, RFC1918 LAN, CGNAT, and cloud metadata (169.254.169.254) during DNS pre-check and right before TCP dial to defeat DNS rebinding.',
      'Bounded concurrent goroutine worker pool with in-flight deduplication and graceful SIGTERM shutdown.',
      'Automated incident state machine opening/resolving outages with recovery duration and SSRF-safe Discord/Slack webhook delivery.',
      'Storage adapter pattern supporting zero-Docker local SQLite alongside production PostgreSQL migrations & multi-stage distroless Dockerfile.',
    ],
    repoUrl: 'https://github.com/anggasspm/pulseguard',
  },
  {
    num: '02',
    category: 'Python · Applied AI & Privacy',
    title: 'DocAudit',
    tagline: 'UU PDP Privacy-First Contract & SOP Hybrid RAG Analyzer',
    description:
      'Editorial legal-tech audit desk that scrubs Indonesian & global PII before storage, detects high-risk contract clauses with clickable page citations, and streams grounded Hybrid RAG answers via SSE.',
    metrics: ['Pre-Storage PII Scrub', 'BM25 + Vector RRF', '24h Auto-TTL'],
    stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'pgvector', 'SSE'],
    architectureNotes: [
      'UU PDP (UU No. 27/2022) Privacy-by-Design: redacts NIK, NPWP, bank accounts, phone numbers, emails, and optional salary figures into [REDACTED_*] tokens before vector indexing or LLM calls.',
      'Hybrid RAG retrieval fusing BM25 lexical scoring with 128-dim cosine similarity via Reciprocal Rank Fusion (RRF), strictly isolated by document_id & workspace_id.',
      'Prompt-injection sanitizer strips invisible zero-width Unicode chars and flags embedded override directives.',
      'Background TTL reaper automatically purges expired documents (1–24h) plus instant permanent Right-to-be-Forgotten deletion.',
    ],
    repoUrl: 'https://github.com/anggasspm/docaudit',
  },
  {
    num: '03',
    category: 'Rust · WebAssembly & Security',
    title: 'ZeroUpload',
    tagline: '100% Client-Side PDF, Image & KTP Watermark Studio',
    description:
      'Zero-egress privacy studio compiled from Rust to WebAssembly running inside a Web Worker — diagonal KTP watermarking, irreversible pixel redaction, EXIF-free compression, and local PDF merge/split.',
    metrics: ['885 KB Rust Wasm', '0 Bytes Uploaded', 'Strict CSP Enforced'],
    stack: ['Rust', 'WebAssembly', 'Web Worker', 'Next.js', 'TypeScript', 'lopdf'],
    architectureNotes: [
      'Pure Rust core (zeroupload-core) compiled with wasm-pack + wasm-opt into an 885 KB binary covering image compositing, Lanczos3 compression, SHA-256 hashing, and PDF manipulation.',
      'Dedicated module Web Worker keeps heavy image & multi-PDF processing completely off the main thread for 60fps interaction.',
      'Strict Content-Security-Policy (connect-src self blob: data:) with zero third-party trackers; verifiable via DevTools Network tab or offline mode.',
      'Ethical guardrails aligned with UU PDP Pasal 68: protective watermarking, irreversible redaction, and metadata removal only.',
    ],
    repoUrl: 'https://github.com/anggasspm/zeroupload',
  },
  {
    num: '04',
    category: 'AI · Developer Tooling',
    title: 'GitBrief',
    tagline: 'Plain-English GitHub Repository & Pull Request Intelligence',
    description:
      'Transforms any GitHub repository or pull request into structured plain-English explanations with automated risk scoring, architectural summaries, and breaking-change detection.',
    metrics: ['PR Risk Scoring', 'Breaking-Change Alerts', 'Live on Vercel'],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Vercel AI SDK', 'Tailwind CSS'],
    architectureNotes: [
      'Parses pull request diffs and repository metadata into concise review briefs for faster engineering triage.',
      'Surfaces breaking API/schema changes and assigns transparent risk levels before merge.',
      'Deployed live on Vercel with strict TypeScript and clean developer UX.',
    ],
    liveUrl: 'https://gitbriefs.vercel.app/',
    repoUrl: 'https://github.com/anggasspm',
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-[1240px] px-[6vw] py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs tracking-[0.14em] text-gold tabular-nums">02</span>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-semibold tracking-[-0.025em] text-ink">
            Selected Systems
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
          4 Production-Grade Flagship Projects
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleMouseMove}
            data-hover
            className="cosmic-card group relative flex flex-col justify-between overflow-hidden rounded-[16px] p-6 transition-all duration-300 sm:p-7 before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 before:content-[''] hover:before:opacity-100 before:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgba(232,168,85,0.09),transparent_62%)]"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-[rgba(255,244,224,0.12)] bg-[rgba(255,244,224,0.03)] px-3 py-1 font-mono text-[10.5px] tracking-[0.06em] text-gold-soft">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-muted/70 tabular-nums">{project.num}</span>
              </div>

              <h3 className="mt-5 font-display text-[26px] font-semibold tracking-[-0.02em] text-ink">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-[11.5px] text-gold/90">{project.tagline}</p>

              <p className="mt-3.5 text-[14.5px] leading-[1.68] text-muted">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center gap-1.5 rounded-[6px] border border-gold/20 bg-gold/[0.06] px-2.5 py-1 font-mono text-[11px] text-gold-soft tabular-nums"
                  >
                    <Shield className="h-3 w-3 text-gold" />
                    {metric}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-6 border-t border-line pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[5px] border border-[rgba(255,244,224,0.08)] bg-[rgba(255,244,224,0.03)] px-2.5 py-0.5 font-mono text-[10.5px] text-ink/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  data-hover
                  className="inline-flex items-center gap-1.5 font-mono text-[11.5px] tracking-[0.06em] text-muted uppercase transition-colors hover:text-gold-soft"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Architecture Brief
                </button>

                <a
                  href={project.liveUrl ?? project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-hover
                  className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium tracking-[0.06em] text-gold-soft uppercase transition-colors hover:text-[#FFF8EB]"
                >
                  {project.liveUrl ? 'Open Live App' : 'View on GitHub'}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dossier-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-[16px] border border-[rgba(255,244,224,0.16)] bg-[#0A0C12] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">
                    {selected.num} · {selected.category}
                  </p>
                  <h3
                    id="project-dossier-title"
                    className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-ink"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">{selected.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close architecture brief"
                  className="rounded-full border border-line p-2 text-muted transition-colors hover:border-gold/40 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5 p-6">
                <p className="text-sm leading-relaxed text-ink/90">{selected.description}</p>

                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.12em] text-gold-soft uppercase">
                    Key Engineering &amp; Security Decisions
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selected.architectureNotes.map((note, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {selected.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-[5px] border border-line bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10.5px] text-ink/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gold px-4 font-mono text-xs font-semibold text-[#090A0D] hover:bg-gold-soft"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[rgba(255,244,224,0.18)] px-4 font-mono text-xs text-ink hover:border-gold/50 hover:text-gold-soft"
                    >
                      GitHub Repo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
