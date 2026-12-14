'use client';

import { useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import type { ProjectId } from '@/data/projects';

const LATENCY_SAMPLES = [
  { ms: 24, ok: true },
  { ms: 22, ok: true },
  { ms: 26, ok: true },
  { ms: 25, ok: true },
  { ms: 29, ok: true },
  { ms: 23, ok: true },
  { ms: 21, ok: true },
  { ms: 24, ok: true },
  { ms: 27, ok: true },
  { ms: 22, ok: true },
  { ms: 25, ok: true },
  { ms: 23, ok: true },
  { ms: 26, ok: true },
  { ms: 164, ok: false },
  { ms: 31, ok: true },
  { ms: 24, ok: true },
  { ms: 22, ok: true },
  { ms: 25, ok: true },
  { ms: 23, ok: true },
  { ms: 21, ok: true },
];

function PulseGuardPreview() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const current = hoveredIdx !== null ? LATENCY_SAMPLES[hoveredIdx] : LATENCY_SAMPLES[19];

  return (
    <div className="flex h-full flex-col justify-between p-4 font-mono text-[11px]">
      {/* Top endpoint & live latency */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              current.ok ? 'bg-emerald-signal' : 'bg-accent'
            }`}
          />
          <span className="truncate text-muted">GET /v1/health</span>
        </div>
        <span
          className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] tabular-nums ${
            current.ok
              ? 'border-emerald-signal/25 bg-emerald-signal/10 text-emerald-signal'
              : 'border-accent/30 bg-accent/10 text-accent-soft'
          }`}
        >
          {current.ok ? `200 OK · ${current.ms}ms` : `DEGRADED · ${current.ms}ms`}
        </span>
      </div>

      {/* Crisp SVG Sparkline */}
      <div className="my-2">
        <svg
          viewBox="0 0 320 56"
          className="h-[54px] w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pgSparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1="14" x2="320" y2="14" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1="0" y1="42" x2="320" y2="42" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <path
            d="M0,40 L18,42 L36,38 L54,39 L72,35 L90,41 L108,43 L126,39 L144,37 L162,42 L180,38 L198,40 L216,37 L232,12 L248,33 L266,40 L284,42 L302,39 L320,41 L320,56 L0,56 Z"
            fill="url(#pgSparkFill)"
          />
          <path
            d="M0,40 L18,42 L36,38 L54,39 L72,35 L90,41 L108,43 L126,39 L144,37 L162,42 L180,38 L198,40 L216,37 L232,12 L248,33 L266,40 L284,42 L302,39 L320,41"
            fill="none"
            stroke="#10B981"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="232" cy="12" r="2.5" fill="#E5A952" />
          <circle cx="320" cy="41" r="2.5" fill="#10B981" />
        </svg>
      </div>

      {/* Interactive 20-bar uptime strip */}
      <div>
        <div
          className="flex h-4 items-end gap-[3px]"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {LATENCY_SAMPLES.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Check ${idx + 1}: ${sample.ms}ms`}
              onMouseEnter={() => setHoveredIdx(idx)}
              className={`h-full flex-1 rounded-[2px] transition-opacity ${
                sample.ok
                  ? 'bg-emerald-signal/75 hover:bg-emerald-signal'
                  : 'bg-accent/85 hover:bg-accent-soft'
              } ${hoveredIdx !== null && hoveredIdx !== idx ? 'opacity-45' : 'opacity-100'}`}
            />
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[10px] text-subtle">
          <span className="truncate">SSRF Dialer: 169.254.169.254 blocked</span>
          <span className="shrink-0 text-muted tabular-nums">TLS 1.3 · 84d</span>
        </div>
      </div>
    </div>
  );
}

function DocAuditPreview() {
  const [redacted, setRedacted] = useState(true);

  return (
    <div className="flex h-full flex-col justify-between p-4 font-mono text-[11px]">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-muted">Perjanjian_Kerja_v2.txt</span>
        <button
          type="button"
          onClick={() => setRedacted((v) => !v)}
          className={`shrink-0 rounded-[5px] border px-2 py-0.5 text-[10px] transition-colors ${
            redacted
              ? 'border-emerald-signal/30 bg-emerald-signal/10 text-emerald-signal'
              : 'border-accent/35 bg-accent/10 text-accent-soft'
          }`}
        >
          {redacted ? 'UU PDP Redact: ON' : 'Raw Preview'}
        </button>
      </div>

      {/* Mini legal document pane */}
      <div className="my-2.5 rounded-[8px] border border-line bg-[#08090A] p-3 font-body text-[12px] leading-[1.6] text-muted">
        <div className="flex items-center justify-between text-[10px] font-mono text-subtle">
          <span>Pasal 5.2 — Hak Kekayaan Intelektual</span>
          <span className="text-accent-soft">Risiko Tinggi</span>
        </div>
        <p className="mt-1.5 text-[11.5px] leading-[1.55] text-ink/85">
          Pihak Kedua, NIK{' '}
          {redacted ? (
            <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent-soft">
              [REDACTED_NIK]
            </span>
          ) : (
            <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-muted">
              317401••••••0002
            </span>
          )}{' '}
          rekening{' '}
          {redacted ? (
            <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent-soft">
              [REDACTED_REK]
            </span>
          ) : (
            <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-muted">
              1240••••891
            </span>
          )}{' '}
          mengalihkan seluruh karya pribadi.
        </p>
      </div>

      <div className="flex items-center justify-between text-[10px] text-subtle">
        <span>Hybrid RRF · Citation Spotlight</span>
        <span className="text-muted tabular-nums">Auto-TTL: 23h 58m</span>
      </div>
    </div>
  );
}

function ZeroUploadPreview() {
  const [mode, setMode] = useState<'watermark' | 'redact'>('watermark');

  return (
    <div className="flex h-full flex-col justify-between p-4 font-mono text-[11px]">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-emerald-signal">
          <Lock className="h-3 w-3" />
          0 Bytes Sent
        </span>
        <div className="inline-flex rounded-[6px] border border-line bg-[#08090A] p-[2px]">
          <button
            type="button"
            onClick={() => setMode('watermark')}
            className={`rounded-[4px] px-2 py-0.5 text-[10px] transition-colors ${
              mode === 'watermark'
                ? 'bg-white/[0.1] text-ink'
                : 'text-subtle hover:text-muted'
            }`}
          >
            Watermark
          </button>
          <button
            type="button"
            onClick={() => setMode('redact')}
            className={`rounded-[4px] px-2 py-0.5 text-[10px] transition-colors ${
              mode === 'redact'
                ? 'bg-white/[0.1] text-ink'
                : 'text-subtle hover:text-muted'
            }`}
          >
            Redact
          </button>
        </div>
      </div>

      {/* Stylized Swiss KTP SVG Canvas */}
      <div className="my-2 overflow-hidden rounded-[8px] border border-line bg-[#08090A] px-3 py-2.5">
        <svg viewBox="0 0 300 84" className="h-[78px] w-full" aria-hidden="true">
          {/* Card frame */}
          <rect
            x="1"
            y="1"
            width="298"
            height="82"
            rx="6"
            fill="#101319"
            stroke="rgba(255,255,255,0.10)"
          />
          {/* Header line */}
          <rect x="14" y="12" width="106" height="5" rx="2" fill="rgba(255,255,255,0.22)" />
          {/* Fields */}
          <rect x="14" y="26" width="142" height="7" rx="2" fill="rgba(255,255,255,0.14)" />
          <rect x="14" y="40" width="114" height="5" rx="2" fill="rgba(255,255,255,0.09)" />
          <rect x="14" y="52" width="96" height="5" rx="2" fill="rgba(255,255,255,0.09)" />
          <rect x="14" y="64" width="128" height="5" rx="2" fill="rgba(255,255,255,0.07)" />
          {/* Avatar placeholder */}
          <rect
            x="232"
            y="16"
            width="50"
            height="52"
            rx="4"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.12)"
          />
          <circle cx="257" cy="34" r="9" fill="rgba(255,255,255,0.16)" />
          <path
            d="M242 62 C242 52, 272 52, 272 62"
            fill="rgba(255,255,255,0.14)"
          />

          {mode === 'watermark' ? (
            <g transform="rotate(-14 150 42)" opacity="0.88">
              <text
                x="150"
                y="34"
                textAnchor="middle"
                fill="#E5A952"
                fontSize="8.5"
                fontFamily="monospace"
                letterSpacing="1.6"
              >
                VERIFIKASI BANK · 14/12/2026
              </text>
              <text
                x="150"
                y="54"
                textAnchor="middle"
                fill="#E5A952"
                fontSize="7.5"
                fontFamily="monospace"
                letterSpacing="1.4"
                opacity="0.65"
              >
                TIDAK UNTUK DIPERJUALBELIKAN
              </text>
            </g>
          ) : (
            <g>
              <rect x="12" y="24" width="148" height="11" rx="2" fill="#050608" stroke="#E5A952" strokeWidth="0.9" />
              <text
                x="86"
                y="32"
                textAnchor="middle"
                fill="#E5A952"
                fontSize="7"
                fontFamily="monospace"
                letterSpacing="1"
              >
                PIXELS OVERWRITTEN
              </text>
              <rect x="232" y="25" width="50" height="18" rx="2" fill="#050608" stroke="#E5A952" strokeWidth="0.9" />
            </g>
          )}
        </svg>
      </div>

      <div className="flex items-center justify-between text-[10px] text-subtle">
        <span>Rust WASM · Web Worker</span>
        <span className="text-muted">CSP: connect-src none</span>
      </div>
    </div>
  );
}

function GitBriefPreview() {
  return (
    <div className="flex h-full flex-col justify-between p-4 font-mono text-[11px]">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-ink">PR #142 · feat(auth): rotate JWT</span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded border border-emerald-signal/25 bg-emerald-signal/10 px-1.5 py-0.5 text-[10px] text-emerald-signal tabular-nums">
          <ShieldCheck className="h-3 w-3" />
          Risk 18/100
        </span>
      </div>

      {/* Diff summary & findings */}
      <div className="my-2.5 space-y-2 rounded-[8px] border border-line bg-[#08090A] p-3">
        <div className="flex items-center justify-between text-[10px] tabular-nums">
          <span className="text-muted">6 files analyzed</span>
          <span className="space-x-1.5">
            <span className="text-emerald-signal">+184</span>
            <span className="text-rose-400">-42</span>
          </span>
        </div>
        <div className="flex h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div className="w-[78%] bg-emerald-signal/80" />
          <div className="w-[22%] bg-rose-400/75" />
        </div>
        <div className="space-y-1 pt-1 font-body text-[11.5px] text-muted">
          <div className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-emerald-signal" />
            <span className="truncate">No breaking API contract drift detected</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span className="truncate">Session TTL tightened 24h → 12h (flagged)</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-subtle">
        <span>GitHub REST / Diff Mapper</span>
        <span className="text-emerald-signal">gitbriefs.vercel.app</span>
      </div>
    </div>
  );
}

export default function ProjectPreview({ id }: { id: ProjectId }) {
  return (
    <div className="h-[192px] overflow-hidden rounded-[10px] border border-line bg-[#0B0D10]">
      {id === 'pulseguard' && <PulseGuardPreview />}
      {id === 'docaudit' && <DocAuditPreview />}
      {id === 'zeroupload' && <ZeroUploadPreview />}
      {id === 'gitbrief' && <GitBriefPreview />}
    </div>
  );
}
