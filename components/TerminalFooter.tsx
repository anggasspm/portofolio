'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

type LogItem = { text: string; isCommand?: boolean; accent?: boolean };

export default function TerminalFooter() {
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [inputVal, setInputVal] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const hasBooted = useRef(false);

  useEffect(() => {
    if (hasBooted.current) return;
    hasBooted.current = true;

    const bootSequence: LogItem[] = [
      { text: 'INITIALIZING ANGGAS-OS KERNEL v3.0...' },
      { text: 'GARGANTUA GEODESIC SHADER: LOCKED (r_s = 1.0, PHOTON SPHERE = 1.5 r_s)', accent: true },
      { text: 'MOUNTING 4 SHIPPED SYSTEMS: [PulseGuard, DocAudit, ZeroUpload, GitBrief]' },
      { text: "READY. TYPE 'help' OR 'gargantua' TO INTERACT." },
    ];

    bootSequence.forEach((line, index) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, line]);
      }, 320 * (index + 1));
    });
  }, []);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    const raw = inputVal.trim();
    const cmd = raw.toLowerCase();
    setInputVal('');
    if (!cmd) return;

    const newLogs: LogItem[] = [{ text: raw, isCommand: true }];

    if (cmd === 'help') {
      newLogs.push(
        { text: 'AVAILABLE COMMANDS:' },
        { text: '  whoami           - Display engineer profile' },
        { text: '  projects         - List the 4 shipped systems' },
        { text: '  gargantua        - Control black hole orbital velocity (slow | normal | warp)' },
        { text: '  contact          - Display communication channels' },
        { text: '  download         - Download curriculum vitae (PDF)' },
        { text: '  inspect          - Toggle layout X-Ray wireframe' },
        { text: '  clear            - Clear terminal buffer' },
      );
    } else if (cmd === 'whoami') {
      newLogs.push({
        text: '> I Gusti Bagus Anggas Putra Maheswara — Full-Stack & Systems Engineer. Informatics @ UPN Veteran Jakarta (GPA 3.92).',
      });
    } else if (cmd === 'projects') {
      newLogs.push(
        { text: '> 01. PulseGuard  — Go + Next.js API Uptime Telemetry & Dial-Time Anti-SSRF' },
        { text: '> 02. DocAudit    — FastAPI + Hybrid RAG UU PDP Contract & SOP Analyzer' },
        { text: '> 03. ZeroUpload  — Rust WebAssembly 100% Local PDF, Image & KTP Studio' },
        { text: '> 04. GitBrief    — AI GitHub Repo & PR Risk Intelligence (Live)' },
      );
    } else if (cmd.startsWith('gargantua')) {
      const arg = cmd.split(/\s+/)[1] || 'info';
      if (arg === 'slow') {
        window.dispatchEvent(new CustomEvent('gargantua:mode', { detail: { speed: 0.3 } }));
        newLogs.push({ text: '> Time dilation engaged: accretion disk orbital speed set to 0.3x.', accent: true });
      } else if (arg === 'warp') {
        window.dispatchEvent(new CustomEvent('gargantua:mode', { detail: { speed: 2.6 } }));
        newLogs.push({ text: '> Relativistic overdrive: accretion disk orbital speed set to 2.6x.', accent: true });
      } else if (arg === 'normal') {
        window.dispatchEvent(new CustomEvent('gargantua:mode', { detail: { speed: 1.0 } }));
        newLogs.push({ text: '> Nominal orbit restored (1.0x).', accent: true });
      } else {
        newLogs.push(
          { text: '> GARGANTUA TELEMETRY: Schwarzschild Null-Geodesic Raymarcher (112 steps, ACES Filmic).', accent: true },
          { text: "> Try: 'gargantua slow', 'gargantua warp', or 'gargantua normal'." },
        );
      }
    } else if (cmd === 'contact') {
      newLogs.push(
        { text: '> Email    : anggasspm@gmail.com' },
        { text: '> GitHub   : https://github.com/anggasspm' },
        { text: '> LinkedIn : https://www.linkedin.com/in/anggasspm' },
      );
    } else if (cmd === 'download') {
      newLogs.push({ text: '> Initiating CV transfer...' });
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`;
        link.download = 'CV_Anggas_FullStackDev.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setLogs((prev) => [
          ...prev,
          { text: '> Transfer complete: CV_Anggas_FullStackDev.pdf downloaded.', accent: true },
        ]);
      }, 600);
    } else if (cmd === 'inspect') {
      document.body.classList.toggle('xray-mode');
      newLogs.push({
        text: document.body.classList.contains('xray-mode')
          ? '> Wireframe X-Ray Mode: ENABLED.'
          : '> Wireframe X-Ray Mode: DISABLED.',
        accent: true,
      });
    } else if (cmd === 'clear') {
      setLogs([]);
      return;
    } else {
      newLogs.push({ text: `> Command not found: '${raw}'. Type 'help'.` });
    }

    setLogs((prev) => [...prev, ...newLogs]);
  };

  return (
    <footer
      id="terminal-footer"
      className="relative z-10 mx-auto max-w-[1240px] border-t border-line px-[6vw] pb-10 pt-14"
    >
      <div className="mb-12 flex justify-center">
        <div
          onClick={() => inputRef.current?.focus()}
          className="flex h-[320px] w-full max-w-[760px] cursor-text flex-col overflow-hidden rounded-[12px] border border-[rgba(255,244,224,0.12)] bg-[rgba(4,5,8,0.88)] font-mono text-[12px] text-ink shadow-[0_20px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,244,224,0.06)] backdrop-blur-md"
        >
          <div className="relative flex items-center justify-center border-b border-line bg-white/[0.025] px-4 py-3">
            <div className="absolute left-4 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </div>
            <span className="text-[11px] tracking-[0.08em] text-muted">anggas-os_v3.0</span>
          </div>

          <div
            ref={terminalBodyRef}
            className="flex flex-1 flex-col gap-1.5 overflow-y-auto p-5"
          >
            {logs.map((log, index) => (
              <div
                key={index}
                className={
                  log.isCommand
                    ? 'text-ink'
                    : log.accent
                      ? 'text-gold-soft'
                      : 'text-muted'
                }
              >
                {log.isCommand ? `guest@anggas-os:~$ ${log.text}` : log.text}
              </div>
            ))}

            <div className="mt-1 flex items-center gap-2.5">
              <span className="shrink-0 font-semibold text-gold-soft">guest@anggas-os:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleCommand}
                autoComplete="off"
                spellCheck={false}
                placeholder="type 'help' or 'gargantua warp'..."
                className="flex-1 border-none bg-transparent font-mono text-[12px] text-ink caret-gold outline-none placeholder:text-muted/45"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] tracking-[0.06em] text-muted sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_#E8A855] animate-status-ping" />
            SYSTEM: ONLINE
          </span>
          <span className="hidden text-line sm:inline">·</span>
          <span>GARGANTUA WEBGL · THREE.JS</span>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          data-hover
          aria-label="Back to top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-[rgba(11,13,18,0.7)] text-ink transition-colors hover:border-gold/50 hover:text-gold-soft"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
