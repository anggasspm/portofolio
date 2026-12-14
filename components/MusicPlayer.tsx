'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Music2, Play } from 'lucide-react';

const SPOTIFY_TRACK_ID = '6K4t31amVTZDgR3sKmwUJJ';
const SPOTIFY_TRACK_URL = `https://open.spotify.com/track/${SPOTIFY_TRACK_ID}`;
const SPOTIFY_EMBED_URL = `https://open.spotify.com/embed/track/${SPOTIFY_TRACK_ID}?utm_source=generator&theme=0`;

/**
 * Custom crisp vector homage to Tame Impala's "Currents" album artwork
 * (op-art silver/violet wave lines flowing around a metallic chrome sphere).
 */
function CurrentsCoverArt({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden="true"
      className="shrink-0 overflow-hidden rounded-[9px] shadow-[0_8px_22px_rgba(0,0,0,0.45)]"
    >
      <defs>
        <linearGradient id="currentsBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#26142e" />
          <stop offset="55%" stopColor="#6c244b" />
          <stop offset="100%" stopColor="#c4525b" />
        </linearGradient>
        <radialGradient id="currentsOrb" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="32%" stopColor="#d4ccd9" />
          <stop offset="72%" stopColor="#634f6e" />
          <stop offset="100%" stopColor="#1e1324" />
        </radialGradient>
      </defs>
      <rect width="80" height="80" fill="url(#currentsBg)" />
      {/* Hypnotic flowing parallel wave streams parting around sphere */}
      <g fill="none" stroke="rgba(244,234,242,0.52)" strokeWidth="1.6">
        <path d="M0 10 C22 10, 32 16, 42 18 C54 20, 66 12, 80 12" />
        <path d="M0 18 C22 18, 30 22, 42 22 C54 22, 66 18, 80 20" />
        <path d="M0 28 C18 28, 26 24, 42 24 C56 24, 68 28, 80 30" />
        <path d="M0 52 C18 52, 26 56, 42 56 C56 56, 68 50, 80 48" />
        <path d="M0 62 C22 62, 30 58, 42 60 C54 62, 66 64, 80 62" />
        <path d="M0 70 C24 70, 34 66, 44 68 C58 70, 68 72, 80 71" />
      </g>
      {/* Iconic crimson-violet wake ribbon */}
      <path
        d="M0 40 C20 40, 28 38, 42 40 C56 42, 66 40, 80 39"
        stroke="#ff7e66"
        strokeWidth="3.2"
        fill="none"
        opacity="0.88"
      />
      {/* Metallic Currents Sphere */}
      <circle cx="42" cy="40" r="14.5" fill="url(#currentsOrb)" />
      <circle cx="42" cy="40" r="14.5" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" />
    </svg>
  );
}

/**
 * v7o-inspired floating collapsible Liquid Glass Spotify Player
 * featuring "The Less I Know The Better" — Tame Impala.
 */
export default function MusicPlayer() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      role="region"
      aria-label="Music player — The Less I Know The Better by Tame Impala"
      className="fixed bottom-4 right-4 z-50 w-[min(352px,calc(100vw-24px))] overflow-hidden rounded-[22px] border border-white/20 shadow-[0_28px_80px_rgba(0,0,0,0.62),inset_0_1.5px_0_rgba(255,255,255,0.28)] backdrop-blur-[24px] transition-all duration-300"
      style={{
        background:
          'linear-gradient(150deg, rgba(112, 34, 68, 0.52) 0%, rgba(22, 14, 20, 0.86) 54%, rgba(12, 10, 13, 0.92) 100%)',
      }}
    >
      {/* Expanded Full Spotify Embed Area */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-b border-white/10 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.06em] text-white/70 uppercase">
                <Music2 className="h-3.5 w-3.5 text-[#ff8e7a]" />
                <span>Now Spinning · Currents</span>
              </div>
              <a
                href={SPOTIFY_TRACK_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-0.5 font-mono text-[10px] text-white/80 transition-colors hover:bg-white/[0.16] hover:text-white"
              >
                Spotify
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>

            {/* Real Playable Official Spotify Track Embed */}
            {expanded && (
              <div className="overflow-hidden rounded-[14px] border border-white/10 bg-black/40">
                <iframe
                  title="Tame Impala — The Less I Know The Better on Spotify"
                  src={SPOTIFY_EMBED_URL}
                  width="100%"
                  height="152"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="block w-full border-0"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compact Liquid Glass Mini Bar (always accessible at bottom-right) */}
      <div className="flex items-center gap-3 p-2.5">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <CurrentsCoverArt size={46} />

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="truncate text-[13px] font-medium tracking-[-0.01em] text-white">
                The Less I Know The Better
              </span>
              <span className="flex h-3 shrink-0 items-end gap-[2px]" aria-hidden="true">
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
              </span>
            </div>
            <div className="mt-0.5 truncate font-mono text-[10.5px] text-white/60">
              Tame Impala · Currents
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? 'Collapse music player' : 'Expand and play track'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#120b10] shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 active:scale-95"
        >
          {expanded ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? 'Minimize player' : 'Expand player'}
          className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white sm:flex"
        >
          {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
