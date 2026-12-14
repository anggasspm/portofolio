import type { ProjectId } from '@/data/projects';

/**
 * Curated gallery-matte miniature product compositions for the floating reel,
 * mobile cards, and slide-over case study sheet. Pure lightweight SVG/HTML,
 * zero WebGL, crisp at any Retina pixel ratio.
 */
export default function ProjectArtwork({
  id,
  matteBg,
}: {
  id: ProjectId;
  matteBg: string;
}) {
  return (
    <div
      style={{ backgroundColor: matteBg }}
      className="flex h-full w-full items-center justify-center p-6 sm:p-7"
    >
      {id === 'pulseguard' && (
        <div className="w-full overflow-hidden rounded-[6px] border border-white/10 bg-[#111317] p-4 text-[#ECEBE7] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] text-white/60">
            <span>pulseguard / monitors</span>
            <span className="text-[#34D399]">99.98%</span>
          </div>
          <svg viewBox="0 0 280 62" className="mt-3 h-[56px] w-full" aria-hidden="true">
            <path
              d="M0,44 L24,42 L48,46 L72,40 L96,43 L120,39 L144,44 L168,14 L192,36 L216,42 L240,40 L264,43 L280,41"
              fill="none"
              stroke="#34D399"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="168" cy="14" r="2.8" fill="#F59E0B" />
            <circle cx="280" cy="41" r="2.5" fill="#34D399" />
          </svg>
          <div className="mt-3 flex items-center justify-between font-mono text-[9.5px] text-white/45">
            <span>dial-time anti-ssrf</span>
            <span>24ms · TLS 1.3</span>
          </div>
        </div>
      )}

      {id === 'docaudit' && (
        <div className="w-full overflow-hidden rounded-[6px] border border-[#141413]/12 bg-[#FAF9F6] p-4 text-[#141413] shadow-[0_18px_40px_rgba(20,20,19,0.12)]">
          <div className="flex items-center justify-between border-b border-[#141413]/10 pb-2 font-mono text-[9.5px] text-[#666560]">
            <span>Perjanjian_Kerja_v2.txt</span>
            <span className="rounded bg-[#141413] px-1.5 py-0.5 text-[8.5px] text-[#FAF9F6]">
              UU PDP
            </span>
          </div>
          <div className="mt-3 space-y-2 text-[11px] leading-[1.5] text-[#4A4945]">
            <div className="font-medium text-[#141413]">Pasal 5.2 — Hak Kekayaan Intelektual</div>
            <p className="text-[10.5px]">
              NIK{' '}
              <span className="rounded-[3px] bg-[#141413] px-1 py-0.5 font-mono text-[9px] text-[#ECEBE7]">
                [REDACTED_NIK]
              </span>{' '}
              mengalihkan seluruh karya pribadi di luar jam kerja.
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-[#141413]/10 pt-2 font-mono text-[9px] text-[#666560]">
            <span>Hybrid RRF · 6 Temuan</span>
            <span>TTL 24h</span>
          </div>
        </div>
      )}

      {id === 'zeroupload' && (
        <div className="w-full overflow-hidden rounded-[6px] border border-[#141413]/12 bg-[#F8F7F4] p-4 text-[#141413] shadow-[0_18px_40px_rgba(20,20,19,0.10)]">
          <div className="flex items-center justify-between border-b border-[#141413]/10 pb-2 font-mono text-[9.5px] text-[#666560]">
            <span>zeroupload / wasm</span>
            <span className="font-medium text-[#141413]">0 B sent</span>
          </div>
          <svg viewBox="0 0 260 80" className="mt-3 h-[72px] w-full" aria-hidden="true">
            <rect
              x="1"
              y="1"
              width="258"
              height="78"
              rx="4"
              fill="#EFECE5"
              stroke="rgba(20,20,19,0.16)"
            />
            <rect x="14" y="14" width="94" height="5" rx="1.5" fill="rgba(20,20,19,0.28)" />
            <rect x="14" y="28" width="124" height="6" rx="1.5" fill="rgba(20,20,19,0.16)" />
            <rect x="14" y="42" width="96" height="5" rx="1.5" fill="rgba(20,20,19,0.12)" />
            <rect x="14" y="54" width="110" height="5" rx="1.5" fill="rgba(20,20,19,0.10)" />
            <rect
              x="198"
              y="15"
              width="46"
              height="50"
              rx="3"
              fill="rgba(20,20,19,0.08)"
              stroke="rgba(20,20,19,0.14)"
            />
            <g transform="rotate(-14 130 40)">
              <text
                x="130"
                y="38"
                textAnchor="middle"
                fill="#D43E1A"
                fontSize="8"
                fontFamily="monospace"
                letterSpacing="1.4"
              >
                VERIFIKASI · LOCAL ONLY
              </text>
              <text
                x="130"
                y="54"
                textAnchor="middle"
                fill="#141413"
                opacity="0.45"
                fontSize="7"
                fontFamily="monospace"
                letterSpacing="1.2"
              >
                RUST WEBASSEMBLY WORKER
              </text>
            </g>
          </svg>
        </div>
      )}

      {id === 'gitbrief' && (
        <div className="w-full overflow-hidden rounded-[6px] border border-white/10 bg-[#101216] p-4 text-[#ECEBE7] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[9.5px] text-white/60">
            <span>PR #142 · auth/jwt</span>
            <span className="text-[#93C5FD]">Risk 18/100</span>
          </div>
          <div className="mt-3 space-y-2.5">
            <div className="flex h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="w-[76%] bg-[#34D399]" />
              <div className="w-[24%] bg-[#F87171]" />
            </div>
            <div className="space-y-1 text-[10.5px] text-white/75">
              <div>+184 / -42 across 6 files</div>
              <div className="text-white/50">No breaking schema drift detected</div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px] text-white/45">
            <span>gitbriefs.vercel.app</span>
            <span>Live</span>
          </div>
        </div>
      )}
    </div>
  );
}
