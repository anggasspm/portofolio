'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Github,
  Grid3X3,
  Linkedin,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectId } from '@/data/projects';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (id: ProjectId) => void;
  onCopyEmail: () => void;
}

interface PaletteAction {
  id: string;
  group: 'Selected Systems' | 'Navigate' | 'Quick Actions';
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollTo = (id: string) => {
    onClose();
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const actions = useMemo<PaletteAction[]>(() => {
    const projectActions: PaletteAction[] = PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      group: 'Selected Systems',
      label: `${p.title} — ${p.domain}`,
      hint: p.slug,
      keywords: `${p.title} ${p.domain} ${p.stack.join(' ')}`.toLowerCase(),
      icon: <FileCode2 className="h-4 w-4 text-accent" />,
      run: () => {
        onClose();
        onSelectProject(p.id);
      },
    }));

    const navActions: PaletteAction[] = [
      {
        id: 'nav-hero',
        group: 'Navigate',
        label: 'Overview',
        hint: '#hero',
        keywords: 'home hero top overview start',
        icon: <ArrowRight className="h-3.5 w-3.5 text-muted" />,
        run: () => scrollTo('hero'),
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Selected Work (4 Systems)',
        hint: '#projects',
        keywords: 'work projects portfolio case studies',
        icon: <ArrowRight className="h-3.5 w-3.5 text-muted" />,
        run: () => scrollTo('projects'),
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'Profile & Experience',
        hint: '#about',
        keywords: 'about bio education upnvj experience',
        icon: <ArrowRight className="h-3.5 w-3.5 text-muted" />,
        run: () => scrollTo('about'),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Technical Stack Matrix',
        hint: '#skills',
        keywords: 'skills tech stack go rust python typescript',
        icon: <ArrowRight className="h-3.5 w-3.5 text-muted" />,
        run: () => scrollTo('skills'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact & CV',
        hint: '#contact',
        keywords: 'contact hire email cv resume',
        icon: <ArrowRight className="h-3.5 w-3.5 text-muted" />,
        run: () => scrollTo('contact'),
      },
      {
        id: 'nav-terminal',
        group: 'Navigate',
        label: 'Interactive Developer Terminal',
        hint: '#terminal',
        keywords: 'terminal cli console anggas-os',
        icon: <Terminal className="h-3.5 w-3.5 text-muted" />,
        run: () => scrollTo('terminal-footer'),
      },
    ];

    const quickActions: PaletteAction[] = [
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: 'Copy email address',
        hint: 'anggasspm@gmail.com',
        keywords: 'copy email mailto contact',
        icon: <Copy className="h-3.5 w-3.5 text-accent" />,
        run: () => {
          onClose();
          onCopyEmail();
        },
      },
      {
        id: 'act-cv',
        group: 'Quick Actions',
        label: 'Download Curriculum Vitae',
        hint: 'PDF',
        keywords: 'download cv resume pdf',
        icon: <Download className="h-3.5 w-3.5 text-muted" />,
        run: () => {
          onClose();
          const a = document.createElement('a');
          a.href = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`;
          a.download = 'CV_Anggas_FullStackDev.pdf';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        },
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: 'github.com/anggasspm',
        keywords: 'github code repo open',
        icon: <Github className="h-3.5 w-3.5 text-muted" />,
        run: () => {
          onClose();
          window.open('https://github.com/anggasspm', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com/in/anggasspm',
        keywords: 'linkedin social profile',
        icon: <Linkedin className="h-3.5 w-3.5 text-muted" />,
        run: () => {
          onClose();
          window.open('https://www.linkedin.com/in/anggasspm', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-gitbrief-live',
        group: 'Quick Actions',
        label: 'Launch GitBrief Live App',
        hint: 'gitbriefs.vercel.app',
        keywords: 'gitbrief demo live vercel',
        icon: <ExternalLink className="h-3.5 w-3.5 text-emerald-signal" />,
        run: () => {
          onClose();
          window.open('https://gitbriefs.vercel.app/', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-xray',
        group: 'Quick Actions',
        label: 'Toggle Architectural X-Ray Grid',
        hint: 'dev mode',
        keywords: 'xray wireframe grid inspect debug',
        icon: <Grid3X3 className="h-3.5 w-3.5 text-muted" />,
        run: () => {
          document.body.classList.toggle('xray-mode');
          onClose();
        },
      },
    ];

    return [...projectActions, ...navActions, ...quickActions];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, onCopyEmail, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  const groups: PaletteAction['group'][] = ['Selected Systems', 'Navigate', 'Quick Actions'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in w-full max-w-[560px] overflow-hidden rounded-[14px] border border-line-strong bg-[#0C0E12] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to system, section, or action..."
            className="w-full bg-transparent font-body text-[14px] text-ink outline-none placeholder:text-subtle"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-[6px] border border-line bg-surface p-1 text-muted transition-colors hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Grouped Command List */}
        <div className="max-h-[380px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-[12px] text-subtle">
              No matching command for &ldquo;{query}&rdquo;
            </div>
          ) : (
            groups.map((groupName) => {
              const items = filtered.filter((a) => a.group === groupName);
              if (items.length === 0) return null;
              return (
                <div key={groupName} className="mb-2 last:mb-0">
                  <div className="px-2.5 pb-1 pt-2 font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
                    {groupName}
                  </div>
                  {items.map((item) => {
                    const flatIndex = filtered.findIndex((f) => f.id === item.id);
                    const isSelected = flatIndex === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(flatIndex)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between gap-3 rounded-[8px] px-2.5 py-2 text-left transition-colors ${
                          isSelected
                            ? 'bg-white/[0.08] text-ink'
                            : 'text-muted hover:bg-white/[0.04] hover:text-ink'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className="shrink-0">{item.icon}</span>
                          <span className="truncate text-[13.5px]">{item.label}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-subtle">
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Keyboard Legend Footer */}
        <div className="flex items-center justify-between border-t border-line bg-surface/60 px-4 py-2 font-mono text-[10.5px] text-subtle">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-line bg-bg px-1 py-0.5 text-[10px] text-muted">
                ↑↓
              </kbd>{' '}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-line bg-bg px-1 py-0.5 text-[10px] text-muted">
                ↵
              </kbd>{' '}
              select
            </span>
          </div>
          <span>
            <kbd className="rounded border border-line bg-bg px-1 py-0.5 text-[10px] text-muted">
              Esc
            </kbd>{' '}
            close
          </span>
        </div>
      </div>
    </div>
  );
}
