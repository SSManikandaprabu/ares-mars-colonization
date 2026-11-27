'use client';

import { useAresStore } from '@/lib/store';
import { audioManager } from '@/lib/audio';
import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';

export function AudioToggle() {
  const { soundEnabled, toggleSound, isLoaded } = useAresStore();
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Show polite sound invitation 1.5s after preloader finishes if not yet enabled
    if (isLoaded && !soundEnabled) {
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isLoaded, soundEnabled]);

  const handleToggle = () => {
    const active = audioManager.toggle();
    if (active) {
      audioManager.playClick();
    }
    toggleSound();
    setShowPrompt(false);
  };

  return (
    <div className="relative flex items-center">
      {/* Tasteful Sound Banner Prompt */}
      {showPrompt && !soundEnabled && (
        <div
          onClick={handleToggle}
          className="hidden md:flex items-center gap-2 mr-3 px-2.5 py-1 bg-void/90 border border-mars-orange/40 text-bone hover:border-mars-orange text-[10px] font-mono tracking-widest uppercase cursor-pointer animate-pulse transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-mars-orange animate-ping" />
          <span>[ ENABLE AUDIO ]</span>
        </div>
      )}

      {/* Primary HUD sound button with animated equalizer bars */}
      <button
        onClick={handleToggle}
        onMouseEnter={() => audioManager.playHover()}
        aria-label={soundEnabled ? 'Mute mission audio' : 'Enable mission audio'}
        data-interactive="true"
        className="group relative flex items-center gap-2 px-2.5 py-1.5 bg-void/60 hover:bg-white/5 border border-white/10 hover:border-mars-orange/60 transition-all duration-200"
      >
        {soundEnabled ? (
          <Volume2 className="w-3.5 h-3.5 text-mars-orange" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-bone/50 group-hover:text-bone" />
        )}

        {/* Visualizer bars */}
        <div className="flex items-end gap-0.5 h-3 w-4">
          <span
            className={`w-0.5 bg-mars-orange transition-all duration-150 ${
              soundEnabled ? 'h-3 animate-pulse' : 'h-1 bg-bone/30'
            }`}
          />
          <span
            className={`w-0.5 bg-mars-orange transition-all duration-200 delay-75 ${
              soundEnabled ? 'h-2 animate-bounce' : 'h-1.5 bg-bone/30'
            }`}
          />
          <span
            className={`w-0.5 bg-mars-orange transition-all duration-150 delay-150 ${
              soundEnabled ? 'h-2.5 animate-pulse' : 'h-1 bg-bone/30'
            }`}
          />
        </div>

        <span className="text-[10px] font-mono tracking-widest text-bone/70 uppercase">
          {soundEnabled ? 'AUDIO ON' : 'MUTED'}
        </span>
      </button>
    </div>
  );
}
