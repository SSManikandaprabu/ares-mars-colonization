'use client';

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { LANDING_SITES, LandingSite } from '@/content/copy';
import { useAresStore } from '@/lib/store';
import { audioManager } from '@/lib/audio';
import { gsap, ScrollTrigger } from '@/lib/gsap';

// Dynamically import MarsCanvas with SSR disabled for clean client Three.js execution
const MarsCanvas = dynamic(() => import('./MarsCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-void text-bone/40 font-mono text-xs tracking-widest uppercase">
      <div className="w-8 h-8 rounded-full border border-mars-orange border-t-transparent animate-spin mb-4" />
      <span>INITIALIZING MARS TELEMETRY SPHERE...</span>
    </div>
  ),
});

export function Globe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { selectedSiteId, setSelectedSiteId, setActiveChapter } = useAresStore();
  const [selectedSite, setSelectedSite] = useState<LandingSite>(
    LANDING_SITES.find((s) => s.id === selectedSiteId) || LANDING_SITES[0]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        pin: true,
        start: 'top top',
        end: '+=120%',
        onToggle: (self) => {
          if (self.isActive) setActiveChapter(5);
        },
      });
    }, container);

    return () => ctx.revert();
  }, [setActiveChapter]);

  const handleSelectSite = (site: LandingSite) => {
    setSelectedSite(site);
    setSelectedSiteId(site.id);
  };

  return (
    <section
      ref={containerRef}
      id="globe"
      className="relative w-full h-screen bg-void flex flex-col justify-between px-6 sm:px-14 pt-20 pb-12 overflow-hidden select-none"
    >
      {/* 3D Canvas Viewport in Background */}
      <div className="absolute inset-0 z-0">
        <MarsCanvas
          selectedSite={selectedSite}
          onSelectSite={handleSelectSite}
        />
      </div>

      {/* Top Header & Chapter Badge */}
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pointer-events-none max-w-[1700px] w-full mx-auto">
        <div>
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 bg-void/80 border border-white/15 text-mars-orange font-mono text-[11px] tracking-widest uppercase">
              {'CH-05 // RECONNAISSANCE'}
            </span>
            <span className="text-[11px] font-mono tracking-widest text-bone/50 uppercase">
              INTERACTIVE ORBITAL GLOBE
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-bone tracking-tight uppercase mt-3">
            SELECT PRIMARY TOUCHDOWN SECTOR.
          </h2>
          <p className="text-xs sm:text-sm font-body text-bone/70 max-w-lg mt-1">
            Click landing coordinates or drag to rotate Mars. Real-time atmospheric profiles streamed from orbital reconnaissance probes.
          </p>
        </div>

        {/* Site Quick-Tabs for Accessibility */}
        <div className="flex items-center gap-2 pointer-events-auto bg-void/80 p-1.5 border border-white/10">
          {LANDING_SITES.map((site) => (
            <button
              key={site.id}
              onClick={() => {
                audioManager.playClick();
                handleSelectSite(site);
              }}
              onMouseEnter={() => audioManager.playHover()}
              data-interactive="true"
              className={`px-3 py-1.5 font-mono text-[10px] tracking-widest uppercase transition-all ${
                selectedSite.id === site.id
                  ? 'bg-mars-orange text-void font-bold shadow-[0_0_10px_#FF5A1F]'
                  : 'text-bone/60 hover:text-bone hover:bg-white/5'
              }`}
            >
              {site.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Side HUD Telemetry Data Panel */}
      <div className="relative z-10 max-w-[1700px] w-full mx-auto flex justify-end mt-auto pointer-events-none">
        <div className="w-full sm:w-[420px] bg-void/90 border border-white/15 backdrop-blur-md p-6 pointer-events-auto transition-all duration-300">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-mars-orange uppercase block">
                LANDING COORDINATES
              </span>
              <h3 className="font-display text-2xl text-bone tracking-tight uppercase">
                {selectedSite.name}
              </h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono tracking-widest text-bone/40 uppercase block">
                GRID
              </span>
              <span className="text-xs font-mono text-bone font-bold">
                {selectedSite.coordinates}
              </span>
            </div>
          </div>

          {/* Staggered Telemetry Metrics Grid */}
          <div className="grid grid-cols-2 gap-4 py-2 border-b border-white/10">
            <div>
              <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                ELEVATION
              </span>
              <span className="font-mono text-xs text-bone font-semibold">
                {selectedSite.elevation}
              </span>
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                TEMPERATURE
              </span>
              <span className="font-mono text-xs text-mars-gold font-semibold">
                {selectedSite.temperature}
              </span>
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                RADIATION DOSE
              </span>
              <span className="font-mono text-xs text-bone font-semibold">
                {selectedSite.radiation}
              </span>
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                DUST STORM RISK
              </span>
              <span className="font-mono text-xs text-mars-orange font-semibold">
                {selectedSite.dustStormRisk}
              </span>
            </div>
          </div>

          {/* Sol Count & Description */}
          <div className="my-4">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-bone/50 mb-2">
              <span>EXPLORATION STATUS</span>
              <span className="text-emerald-400 font-bold">{selectedSite.solCount}</span>
            </div>
            <p className="text-xs font-body text-bone/70 leading-relaxed">
              {selectedSite.description}
            </p>
          </div>

          {/* Direct Reserve Destination CTA */}
          <Link
            href={`/reserve?site=${selectedSite.id}`}
            onClick={() => audioManager.playClick()}
            data-interactive="true"
            className="w-full flex items-center justify-center gap-2 py-3 bg-mars-orange hover:bg-mars-orange/90 text-void font-mono text-xs font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(255,90,31,0.3)] hover:shadow-[0_0_25px_rgba(255,90,31,0.6)]"
          >
            <span>CONFIRM SITE & RESERVE SEAT</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
