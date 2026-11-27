'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BRAND, CHAPTERS } from '@/content/copy';
import { AudioToggle } from './AudioToggle';
import { useAresStore } from '@/lib/store';
import { audioManager } from '@/lib/audio';

export function HUD() {
  const { activeChapter, isLoaded } = useAresStore();
  const [clock, setClock] = useState('00:00:00');

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      const hrs = String(Math.floor(elapsed / 3600)).padStart(2, '0');
      const mins = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
      const secs = String(elapsed % 60).padStart(2, '0');
      setClock(`T+${hrs}:${mins}:${secs}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!isLoaded) return null;

  const currentCh = CHAPTERS[activeChapter] || CHAPTERS[1];

  return (
    <header className="fixed top-0 left-0 w-full z-50 hud-glass hairline-b pointer-events-auto">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
        {/* Brand Wordmark & Chapter Indicator */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            onClick={() => audioManager.playClick()}
            data-interactive="true"
            className="group flex items-center gap-2.5"
          >
            <span className="font-display text-2xl sm:text-3xl tracking-tighter text-bone group-hover:text-mars-orange transition-colors">
              {BRAND.name}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-mars-orange group-hover:shadow-[0_0_8px_#FF5A1F]" />
          </Link>

          <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono tracking-widest text-bone/50 border-l border-white/10 pl-6">
            <span className="text-mars-orange font-bold">{currentCh.code}</span>
            <span>{'//'}</span>
            <span className="text-bone uppercase">{currentCh.title}</span>
          </div>
        </div>

        {/* Center Mission Chronometer */}
        <div className="flex items-center gap-4 font-mono text-[11px] tracking-widest text-bone/80 bg-black/40 px-3.5 py-1.5 border border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-bone/50 hidden sm:inline">TELEMETRY LIVE:</span>
          </div>
          <span className="text-mars-gold font-bold">{clock}</span>
        </div>

        {/* Right Controls: Audio + Manifest Link */}
        <div className="flex items-center gap-3 sm:gap-4">
          <AudioToggle />

          <Link
            href="/reserve"
            onClick={() => audioManager.playClick()}
            data-interactive="true"
            className="group relative px-3 sm:px-4 py-1.5 bg-mars-orange/15 hover:bg-mars-orange border border-mars-orange text-mars-orange hover:text-void font-mono text-[10px] sm:text-xs font-bold tracking-widest uppercase transition-all duration-200"
          >
            <span>RESERVE SEAT</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
