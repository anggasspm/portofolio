'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { PROJECTS, type ProjectId } from '@/data/projects';

type LogItem = { text: string; isCommand?: boolean; accent?: boolean };

interface TerminalFooterProps {
  onSelectProject: (id: ProjectId) => void;
}

const INITIAL_LOGS: LogItem[] = [
  { text: 'ANGGAS-OS v4.0 · OBSIDIAN ARCHITECTURAL RUNTIME (0 WEBGL · 60 FPS)' },
  { text: 'MOUNTED SYSTEMS: [pulseguard, docaudit, zeroupload, gitbrief]', accent: true },
  { text: "TYPE 'help', 'open pulseguard', OR PRESS CTRL+K ANYWHERE." },
];

export default function TerminalFooter({ onSelectProject }: TerminalFooterProps) {
  const [logs, setLogs] = useState<LogItem[]>(INITIAL_LOGS);
  const [inputVal, setInputVal] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    const raw = inputVal.trim();
    const cmd = raw.toLowerCase();
    setInputVal('');
    if (!cmd) return;

    const next: LogItem[] = [{ text: raw, isCommand: true }];

    if (cmd === 'help') {
      next.push(
        { text: 'COMMANDS:' },
        { text: '  whoami           - Engineer profile & GPA' },
        { text: '  projects         - List 4 shipped systems' },
        { text: '  open <name>      - Open Architecture Brief (pulseguard | docaudit | zeroupload | gitbrief)' },
        { text: '  stack            - Core languages & infra' },
        { text: '  contact          - Email, GitHub, LinkedIn' },
        { text: '  download         - Download CV PDF' },
        { text: '  xray             - Toggle 1px architectural wireframe' },
        { text: '  clear            - Clear buffer' },
      );
    } else if (cmd === 'whoami') {
      next.push({
        text: '> I Gusti Bagus Anggas Putra Maheswara — Informatics @ UPN Veteran Jakarta (GPA 3.92).',
      });
    } else if (cmd === 'projects') {
      PROJECTS.forEach((p) => {
        next.push({ text: `> ${p.index}. ${p.title.padEnd(11, ' ')} — ${p.domain} (${p.statusLabel})` });
      });
    } else if (cmd.startsWith('open ')) {
      const target = cmd.replace('open ', '').trim() as ProjectId;
      const found = PROJECTS.find((p) => p.id === target);
      if (found) {
        next.push({ text: `> Opening Architecture Brief for ${found.title}...`, accent: true });
        onSelectProject(found.id);
      } else {
        next.push({
          text: `> Unknown system '${target}'. Try: open pulseguard | docaudit | zeroupload | gitbrief`,
        });
      }
    } else if (cmd === 'stack') {
      next.push({
        text: '> TypeScript · Go 1.27 · Python FastAPI · Rust WebAssembly · Next.js · Postgres/pgvector · SQLite',
      });
    } else if (cmd === 'contact') {
      next.push(
        { text: '> Email    : anggasspm@gmail.com' },
        { text: '> GitHub   : https://github.com/anggasspm' },
        { text: '> LinkedIn : https://www.linkedin.com/in/anggasspm' },
      );
    } else if (cmd === 'download') {
      next.push({ text: '> Downloading CV_Anggas_FullStackDev.pdf...', accent: true });
      const link = document.createElement('a');
      link.href = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`;
      link.download = 'CV_Anggas_FullStackDev.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (cmd === 'xray' || cmd === 'inspect') {
      document.body.classList.toggle('xray-mode');
      next.push({
        text: document.body.classList.contains('xray-mode')
          ? '> Architectural X-Ray Grid: ENABLED.'
          : '> Architectural X-Ray Grid: DISABLED.',
        accent: true,
      });
    } else if (cmd === 'clear') {
      setLogs([]);
      return;
    } else {
      next.push({ text: `> Command not found: '${raw}'. Type 'help'.` });
    }

    setLogs((prev) => [...prev, ...next]);
  };

  return (
    <footer id="terminal-footer" className="relative">
      <div className="mx-auto max-w-[1120px] border-x border-line">
        {/* Compact Interactive Terminal Band */}
        <div className="border-b border-line px-5 py-12 sm:px-10">
          <div
            onClick={() => inputRef.current?.focus()}
            className="mx-auto flex h-[240px] max-w-[780px] cursor-text flex-col overflow-hidden rounded-[12px] border border-line bg-[#0B0D10] font-mono text-[12px]"
          >
            <div className="flex items-center justify-between border-b border-line bg-surface/70 px-4 py-2.5 text-[11px] text-subtle">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span>anggas-os_v4.0</span>
              <span className="text-[10px] text-muted">interactive</span>
            </div>

            <div ref={bodyRef} className="flex flex-1 flex-col gap-1.5 overflow-y-auto p-4">
              {logs.map((log, i) => (
                <div
                  key={i}
                  className={
                    log.isCommand
                      ? 'text-ink'
                      : log.accent
                        ? 'text-accent-soft'
                        : 'text-muted'
                  }
                >
                  {log.isCommand ? `guest@anggas:~$ ${log.text}` : log.text}
                </div>
              ))}

              <div className="mt-1 flex items-center gap-2">
                <span className="shrink-0 text-accent-soft">guest@anggas:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleCommand}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="type 'help' or 'open zeroupload'..."
                  className="flex-1 bg-transparent text-[12px] text-ink caret-accent outline-none placeholder:text-subtle"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Footer Rail */}
        <div className="flex flex-col items-center justify-between gap-4 px-5 py-6 font-mono text-[11px] text-subtle sm:flex-row sm:px-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-signal" />
              ONLINE
            </span>
            <span>·</span>
            <span>I Gusti Bagus Anggas Putra Maheswara</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Built with Next.js + Zero WebGL</span>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-line bg-surface px-3 text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
