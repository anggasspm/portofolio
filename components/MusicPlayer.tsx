'use client';

import { useState } from 'react';
import { ChevronDown, ExternalLink, Music2, Play } from 'lucide-react';
import LiquidGlass from './LiquidGlass';

const SPOTIFY_TRACK_ID = '6K4t31amVTZDgR3sKmwUJJ';
const SPOTIFY_TRACK_URL = `https://open.spotify.com/track/${SPOTIFY_TRACK_ID}`;
const SPOTIFY_EMBED_URL = `https://open.spotify.com/embed/track/${SPOTIFY_TRACK_ID}?utm_source=generator&theme=0`;

function CurrentsCoverArt({ size = 40, circular = true }: { size?: number; circular?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`shrink-0 overflow-hidden border border-white/22 ${
        circular ? 'rounded-full' : 'rounded-[10px]'
      }`}
    >
      <rect width="80" height="80" fill="#18131d" />
      <g fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5">
        <path d="M0 10 C22 10, 32 16, 42 18 C54 20, 66 12, 80 12" />
        <path d="M0 18 C22 18, 30 22, 42 22 C54 22, 66 18, 80 20" />
        <path d="M0 28 C18 28, 26 24, 42 24 C56 24, 68 28, 80 30" />
        <path d="M0 52 C18 52, 26 56, 42 56 C56 56, 68 50, 80 48" />
        <path d="M0 62 C22 62, 30 58, 42 60 C54 62, 66 64, 80 62" />
        <path d="M0 70 C24 70, 34 66, 44 68 C58 70, 68 72, 80 71" />
      </g>
      <path
        d="M0 40 C20 40, 28 38, 42 40 C56 42, 66 40, 80 39"
        stroke="#d95b66"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="42" cy="40" r="14" fill="#d4d4dc" stroke="#ffffff" strokeWidth="1" />
      <circle cx="38" cy="35" r="4" fill="#ffffff" opacity="0.85" />
    </svg>
  );
}

/**
 * Fixed bottom-right Crystal Liquid Glass Spotify Player
 * featuring "The Less I Know The Better" — Tame Impala.
 * - Desktop (>= sm): Full sleek 336px capsule matching the Top Navbar.
 * - Mobile (< sm): Ultra-compact non-intrusive floating pill (artwork + EQ + play)
 *   when collapsed so it never covers content cards; expands cleanly full-width when tapped.
 */
export default function MusicPlayer() {
  const [expanded, setExpanded] = useState(false);
  const [hasMountedEmbed, setHasMountedEmbed] = useState(false);
  const [embedLoaded, setEmbedLoaded] = useState(false);

  const togglePlayer = () => {
    setExpanded((prev) => {
      const next = !prev;
      if (next) setHasMountedEmbed(true);
      return next;
    });
  };

  return (
    <div
      role="region"
      aria-label="Music player — The Less I Know The Better by Tame Impala"
      className={`fixed bottom-4 right-4 z-50 transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-5 sm:right-5 sm:w-[336px] ${
        expanded ? 'left-3 right-3 w-auto sm:left-auto' : 'w-auto'
      }`}
    >
      <LiquidGlass
        variant={expanded ? 'shell' : 'pill'}
        backdrop="overlay"
        radius={expanded ? 24 : 9999}
        elevated={expanded}
        className="w-full"
      >
        {/* Expandable Spotify Embed: collapses both height AND width when minimized so mobile pill stays compact */}
        {hasMountedEmbed && (
          <div className={expanded ? 'block border-b border-white/15 p-3.5' : 'h-0 w-0 overflow-hidden'}>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.08em] text-[#d4e0f2] uppercase">
                <Music2 className="h-3.5 w-3.5 text-white" />
                <span>Currents · 2015</span>
              </div>
              <a
                href={SPOTIFY_TRACK_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/22 bg-[#060a14]/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#f8fbff] transition-colors hover:bg-white/20"
              >
                Spotify
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>

            <div className="relative h-[152px] overflow-hidden rounded-[12px] border border-white/12 bg-[#060a14]">
              {!embedLoaded && (
                <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] text-[#98abc7]">
                  Loading Spotify player…
                </div>
              )}
              <iframe
                title="Tame Impala — The Less I Know The Better on Spotify"
                src={SPOTIFY_EMBED_URL}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                onLoad={() => setEmbedLoaded(true)}
                style={{ colorScheme: 'dark' }}
                className={`block h-full w-full border-0 transition-opacity duration-300 ${
                  embedLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </div>
        )}

        {/* Compact Mini Capsule matching Top Navbar */}
        <div className="flex items-center gap-2.5 px-2 py-1.5 sm:gap-3 sm:px-2.5 sm:py-2">
          <button
            type="button"
            onClick={togglePlayer}
            className="flex min-w-0 flex-1 items-center gap-2.5 text-left sm:gap-3"
          >
            <CurrentsCoverArt size={38} circular={!expanded} />

            {/* Compact EQ indicator on mobile when collapsed; full track title on expanded or desktop */}
            {!expanded && (
              <span className="flex h-3 shrink-0 items-end gap-[2px] sm:hidden" aria-hidden="true">
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
              </span>
            )}

            <div className={`min-w-0 flex-1 ${expanded ? 'block' : 'hidden sm:block'}`}>
              <div className="flex items-center gap-2">
                <span className="truncate text-[13px] font-medium tracking-[-0.015em] text-white [text-shadow:0_1px_8px_rgba(3,5,14,0.92)]">
                  The Less I Know The Better
                </span>
                <span className="flex h-3 shrink-0 items-end gap-[2px]" aria-hidden="true">
                  <span className="eq-bar" />
                  <span className="eq-bar" />
                  <span className="eq-bar" />
                </span>
              </div>
              <div className="mt-0.5 truncate font-mono text-[10.5px] text-[#cfdbee] [text-shadow:0_1px_8px_rgba(3,5,14,0.95)]">
                Tame Impala · Currents
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={togglePlayer}
            aria-label={expanded ? 'Minimize music player' : 'Open and play track'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f8fbff] text-[#04070f] transition-opacity hover:opacity-90"
          >
            {expanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            )}
          </button>
        </div>
      </LiquidGlass>
    </div>
  );
}
