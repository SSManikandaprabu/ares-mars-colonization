'use client';

import { useState, useRef, useEffect } from 'react';
import { COLONY_HOTSPOTS, ColonyHotspot } from '@/content/copy';
import { audioManager } from '@/lib/audio';
import { useAresStore } from '@/lib/store';
import { gsap, ScrollTrigger } from '@/lib/gsap';

// Animated SVG Wireframe Schematics
function WireframeSchematic({ type }: { type: string }) {
  if (type === 'habitat') {
    // Geodesic Dome Wireframe
    return (
      <svg viewBox="0 0 100 60" className="w-full h-16 stroke-mars-orange fill-none">
        <path d="M 10 50 A 40 40 0 0 1 90 50 Z" strokeWidth="1.5" />
        <line x1="50" y1="10" x2="50" y2="50" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="10" y1="50" x2="50" y2="25" strokeWidth="1" />
        <line x1="90" y1="50" x2="50" y2="25" strokeWidth="1" />
        <line x1="28" y1="50" x2="50" y2="10" strokeWidth="1" />
        <line x1="72" y1="50" x2="50" y2="10" strokeWidth="1" />
        <circle cx="50" cy="25" r="2" fill="#FF5A1F" />
      </svg>
    );
  }
  if (type === 'greenhouse') {
    // Hydroponic Hexagonal Bio-lattice
    return (
      <svg viewBox="0 0 100 60" className="w-full h-16 stroke-mars-gold fill-none">
        <polygon points="50,15 65,24 65,42 50,51 35,42 35,24" strokeWidth="1.5" />
        <polygon points="20,15 35,24 35,42 20,51 5,42 5,24" strokeWidth="1" strokeDasharray="2 2" />
        <polygon points="80,15 95,24 95,42 80,51 65,42 65,24" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="50" cy="33" r="3" fill="#F5B66B" />
      </svg>
    );
  }
  if (type === 'power') {
    // Nuclear Core Stirling Array
    return (
      <svg viewBox="0 0 100 60" className="w-full h-16 stroke-mars-orange fill-none">
        <circle cx="50" cy="30" r="18" strokeWidth="1.5" />
        <circle cx="50" cy="30" r="8" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="50" cy="30" r="3" fill="#FF5A1F" />
        <line x1="50" y1="5" x2="50" y2="55" strokeWidth="1" />
        <line x1="25" y1="30" x2="75" y2="30" strokeWidth="1" />
      </svg>
    );
  }
  // Launch Bay Gantry
  return (
    <svg viewBox="0 0 100 60" className="w-full h-16 stroke-bone fill-none">
      <rect x="25" y="45" width="50" height="8" strokeWidth="1.5" />
      <polygon points="50,10 40,45 60,45" strokeWidth="1.5" />
      <line x1="30" y1="20" x2="45" y2="25" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="70" y1="20" x2="55" y2="25" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx="50" cy="18" r="2" fill="#E8E2D9" />
    </svg>
  );
}

export function ColonyTour() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<ColonyHotspot | null>(COLONY_HOTSPOTS[0]);
  const { setActiveChapter, reducedMotion } = useAresStore();

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Pin colony stage and scrub golden hour video for 160vh
      ScrollTrigger.create({
        trigger: container,
        pin: true,
        start: 'top top',
        end: '+=160%',
        scrub: 0.3,
        onUpdate: (self) => {
          if (video && video.duration && !reducedMotion) {
            const target = self.progress * video.duration;
            if (!video.seeking && Math.abs(video.currentTime - target) > 0.04) {
              video.currentTime = target;
            }
          }
        },
        onToggle: (self) => {
          if (self.isActive) setActiveChapter(6);
        },
      });
    }, container);

    return () => ctx.revert();
  }, [reducedMotion, setActiveChapter]);

  return (
    <section
      ref={containerRef}
      id="colony"
      className="relative w-full h-screen bg-void overflow-hidden select-none"
    >
      {/* Pinned Stage Viewport */}
      <div className="w-full h-full flex flex-col justify-between px-6 sm:px-14 pt-20 pb-12">
        {/* Golden Hour Martian Dome Video Background */}
        <video
          ref={videoRef}
          playsInline
          muted
          preload="auto"
          poster="/video/clip-4-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        >
          <source src="/video/clip-4.mp4" type="video/mp4" />
          <source src="/video/clip-4.webm" type="video/webm" />
        </video>

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/70 pointer-events-none" />

        {/* Top Header */}
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pointer-events-none max-w-[1700px] w-full mx-auto">
          <div>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 bg-void/80 border border-white/15 text-mars-orange font-mono text-[11px] tracking-widest uppercase">
                {'CH-06 // INFRASTRUCTURE'}
              </span>
              <span className="text-[11px] font-mono tracking-widest text-bone/50 uppercase">
                PERMANENT SETTLEMENT ARCHITECTURE
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-bone tracking-tight uppercase mt-3">
              COLONY SECTOR ALPHA.
            </h2>
            <p className="text-xs sm:text-sm font-body text-bone/70 max-w-lg mt-1">
              Explore autonomous life-support systems, closed-loop hydroponics, and deep-space fission grids.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono tracking-widest text-bone/50 bg-void/80 px-3 py-1.5 border border-white/10 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-mars-orange animate-ping" />
            <span>INTERACTIVE HOTSPOTS ENGAGED</span>
          </div>
        </div>

        {/* Hotspot Markers Positioned across Stage */}
        <div className="absolute inset-0 max-w-[1700px] mx-auto pointer-events-none">
          {COLONY_HOTSPOTS.map((spot) => {
            const isActive = activeHotspot?.id === spot.id;

            return (
              <div
                key={spot.id}
                className="absolute pointer-events-auto"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                {/* Tactical Pulsing Ring Hotspot Marker */}
                <button
                  onClick={() => {
                    audioManager.playClick();
                    setActiveHotspot(spot);
                  }}
                  onMouseEnter={() => {
                    audioManager.playHover();
                    setActiveHotspot(spot);
                  }}
                  aria-label={`Inspect ${spot.title}`}
                  data-interactive="true"
                  className="group relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-3 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`absolute inset-0 rounded-full animate-ping ${
                      isActive ? 'bg-mars-orange/60' : 'bg-white/20'
                    }`}
                  />
                  <span
                    className={`relative w-4 h-4 rounded-full border-2 transition-all duration-200 flex items-center justify-center ${
                      isActive
                        ? 'bg-mars-orange border-bone shadow-[0_0_15px_#FF5A1F] scale-110'
                        : 'bg-void border-mars-orange/80 group-hover:scale-110'
                    }`}
                  >
                    <span className="w-1 h-1 rounded-full bg-bone" />
                  </span>
                  <span className="absolute left-7 px-2 py-0.5 bg-void/90 border border-white/20 text-[9px] font-mono tracking-widest text-bone whitespace-nowrap uppercase opacity-80 group-hover:opacity-100 transition-opacity">
                    {spot.sector}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Selected Hotspot Detail Card (Bottom Right Floating Glass) */}
        {activeHotspot && (
          <div className="relative z-20 max-w-[1700px] w-full mx-auto flex justify-end pointer-events-none">
            <div className="w-full sm:w-[440px] bg-void/90 border border-white/20 backdrop-blur-md p-6 pointer-events-auto transition-all animate-fadeIn">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-mars-orange text-void font-mono text-[9px] font-bold tracking-widest uppercase">
                    {activeHotspot.sector}
                  </span>
                  <h3 className="font-display text-2xl text-bone tracking-tight uppercase">
                    {activeHotspot.title}
                  </h3>
                </div>
              </div>

              {/* Wireframe Schematic Preview */}
              <div className="bg-black/50 border border-white/10 p-2 mb-4 flex flex-col items-center justify-center">
                <WireframeSchematic type={activeHotspot.id} />
                <span className="text-[8px] font-mono tracking-widest text-bone/40 uppercase mt-1">
                  {'// CAD SCHEMATIC WIREFRAME'}
                </span>
              </div>

              <div className="mb-4">
                <h4 className="text-xs font-mono font-bold text-mars-gold uppercase mb-1">
                  {activeHotspot.subtitle}
                </h4>
                <p className="text-xs font-body text-bone/70 leading-relaxed">
                  {activeHotspot.description}
                </p>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10">
                {activeHotspot.specs.map((s) => (
                  <div key={s.label}>
                    <span className="text-[8px] font-mono tracking-widest text-bone/40 uppercase block">
                      {s.label}
                    </span>
                    <span className="font-mono text-[11px] text-bone font-semibold">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
