'use client';

import { useEffect, useState } from 'react';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 420);
    const t2 = setTimeout(() => {
      setGone(true);
      onComplete();
    }, 820);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[500] flex flex-col items-center justify-center bg-[#040508] transition-opacity duration-500 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-gold/45 shadow-[0_0_24px_rgba(232,168,85,0.35)]" />
        <span className="h-9 w-9 rounded-full bg-[#040508] ring-1 ring-gold-soft/80 shadow-[0_0_16px_rgba(247,209,138,0.45)]" />
      </div>
      <span className="mt-5 font-mono text-[10px] tracking-[0.26em] text-muted uppercase">
        Initializing Event Horizon
      </span>
    </div>
  );
}
