'use client';

import { useEffect, useState } from 'react';
import { audioManager } from '@/lib/audio';
import { useAresStore } from '@/lib/store';
import { BRAND } from '@/content/copy';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(10);
  const [progress, setProgress] = useState(0);
  const [isIgnition, setIsIgnition] = useState(false);
  const [canSkip, setCanSkip] = useState(false);
  const { setIsLoaded } = useAresStore();

  useEffect(() => {
    // Check if user visited before in this session
    const visited = sessionStorage.getItem('ares_visited');
    if (visited) {
      setCanSkip(true);
    }

    let current = 10;
    const interval = setInterval(() => {
      current -= 1;
      setCount(current);
      setProgress((10 - current) * 10);
      audioManager.playCountdownBeep(current === 0);

      if (current === 0) {
        clearInterval(interval);
        setIsIgnition(true);
        sessionStorage.setItem('ares_visited', 'true');

        setTimeout(() => {
          setIsLoaded(true);
          onComplete();
        }, 1100);
      }
    }, 240);

    return () => clearInterval(interval);
  }, [onComplete, setIsLoaded]);

  const handleSkip = () => {
    audioManager.playClick();
    setIsLoaded(true);
    onComplete();
  };

  return (
    <aside
      aria-label="Pre-flight Ignition Sequence"
      className={`fixed inset-0 z-[999] bg-void flex flex-col justify-between p-8 sm:p-14 select-none transition-opacity duration-1000 ${
        isIgnition ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl tracking-tight text-bone">{BRAND.name}</span>
          <span className="text-[10px] font-mono tracking-widest text-bone/40 uppercase">
            {'// ORBITAL CARRIER MANIFEST'}
          </span>
        </div>

        {canSkip && (
          <button
            onClick={handleSkip}
            data-interactive="true"
            className="px-3 py-1 border border-white/20 hover:border-mars-orange text-bone/60 hover:text-bone font-mono text-[10px] tracking-widest uppercase transition-colors"
          >
            [ SKIP SEQUENCE ]
          </button>
        )}
      </div>

      {/* Center Countdown & Ignition Status */}
      <div className="flex flex-col items-center justify-center text-center my-auto">
        <div className="text-[11px] font-mono tracking-widest text-mars-orange mb-4 uppercase">
          {isIgnition ? '/// SYSTEM STATUS: NOMINAL ///' : 'PRE-FLIGHT TELEMETRY SYNCHRONIZING'}
        </div>

        <div className="font-display text-8xl sm:text-[14rem] leading-none text-bone tracking-tighter my-2 tabular-nums">
          {isIgnition ? 'IGNITION' : String(count).padStart(2, '0')}
        </div>

        <div className="text-sm sm:text-base font-body tracking-wider text-bone/70 max-w-md mt-4">
          {isIgnition
            ? 'Main propulsion engaged. Vector locked on Martian transfer orbit.'
            : BRAND.tagline}
        </div>
      </div>

      {/* Bottom Progress Bar & Telemetry Status */}
      <div className="w-full">
        <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-bone/50 mb-3">
          <span>BUFFERS: {progress}%</span>
          <span className="text-mars-orange">CH-01 PROPULSION READY</span>
        </div>
        <div className="w-full h-[2px] bg-white/10 relative overflow-hidden">
          <div
            className="h-full bg-mars-orange transition-all duration-200 ease-out shadow-[0_0_12px_#FF5A1F]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </aside>
  );
}
