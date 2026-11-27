'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useAresStore } from '@/lib/store';

interface CanvasVideoScrubProps {
  clipIndex: number; // 1 to 5
  chapterId: string;
  chapterCode: string;
  headline: string;
  subtext: string;
  telemetry?: Record<string, string>;
  isDescent?: boolean;
  metrics?: { label: string; value: string; suffix?: string }[];
  pinDistanceVh?: number; // default 150vh
}

export function CanvasVideoScrub({
  clipIndex,
  chapterId,
  chapterCode,
  headline,
  subtext,
  telemetry,
  isDescent = false,
  metrics,
  pinDistanceVh = 150,
}: CanvasVideoScrubProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  const { setActiveChapter, setTelemetry } = useAresStore();
  const [currentFrameIndex, setCurrentFrameIndex] = useState(1);
  const [isImagesLoaded, setIsImagesLoaded] = useState(false);

  // Preload 72 WebP frames for instantaneous, stutter-free canvas scrubbing
  const images = useMemo(() => {
    if (typeof window === 'undefined') return [];
    const imgs: HTMLImageElement[] = [];
    const total = 72;
    for (let i = 1; i <= total; i++) {
      const img = new Image();
      const num = String(i).padStart(3, '0');
      img.src = `/seq/clip-${clipIndex}/frame-${num}.webp`;
      imgs.push(img);
    }
    return imgs;
  }, [clipIndex]);

  useEffect(() => {
    let loadedCount = 0;
    images.forEach((img) => {
      if (img.complete) {
        loadedCount++;
      } else {
        img.onload = () => {
          loadedCount++;
          if (loadedCount >= 10 && !isImagesLoaded) {
            setIsImagesLoaded(true);
            drawFrame(1);
          }
        };
      }
    });

    if (loadedCount >= 10) {
      setIsImagesLoaded(true);
      drawFrame(1);
    }

    function drawFrame(idx: number) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const targetImg = images[idx - 1];
      if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) {
        ctx.drawImage(targetImg, 0, 0, canvas.width, canvas.height);
      }
    }
  }, [images, isImagesLoaded]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const headline = headlineRef.current;
    const flash = flashRef.current;
    if (!section || !canvas) return;

    const ctx = gsap.context(() => {
      // 1. PINNED SCRUB TRIGGER
      ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: 'top top',
        end: `+=${pinDistanceVh}%`,
        scrub: 0.25, // tight, immediate tactile scrub
        onUpdate: (self) => {
          const p = self.progress;

          // Scrub canvas frame
          const totalFrames = images.length || 72;
          const targetFrame = Math.max(1, Math.min(totalFrames, Math.floor(p * (totalFrames - 1)) + 1));
          setCurrentFrameIndex(targetFrame);

          const cCtx = canvas.getContext('2d');
          const img = images[targetFrame - 1];
          if (cCtx && img && img.complete && img.naturalWidth > 0) {
            cCtx.drawImage(img, 0, 0, canvas.width, canvas.height);
          }

          // Real-time telemetry calculations
          if (clipIndex === 1) {
            const alt = Math.floor(p * 140);
            const vel = (p * 7.8).toFixed(1);
            setTelemetry({ altitudeKm: alt, velocityKmS: parseFloat(vel) });
          } else if (clipIndex === 2) {
            const dist = (225.4 - p * 8).toFixed(1);
            setTelemetry({ altitudeKm: 412, distanceToMarsMkm: parseFloat(dist) });
          }

          // Chapter transition iris wipe and light flash towards exit
          if (flash) {
            if (p > 0.82) {
              const flashP = (p - 0.82) / 0.18;
              gsap.set(flash, { opacity: flashP * 0.45 });
            } else {
              gsap.set(flash, { opacity: 0 });
            }
          }
        },
        onToggle: (self) => {
          if (self.isActive) {
            const num = parseInt(chapterCode.replace('CH-0', ''), 10) || 1;
            setActiveChapter(num);
          }
        },
      });

      // 2. Headline entrance reveal masked from below
      if (headline) {
        gsap.fromTo(
          headline.querySelectorAll('.reveal-text'),
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [images, pinDistanceVh, clipIndex, chapterCode, setActiveChapter, setTelemetry]);

  return (
    <section
      ref={sectionRef}
      id={chapterId}
      className="relative w-full h-screen overflow-hidden bg-void select-none"
    >
      {/* High-Performance Canvas Image Sequence Scrubber (1280x720 internal res, scaled to fill) */}
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${
          isDescent ? 'animate-plasma-shake' : ''
        }`}
        style={{
          filter: isDescent ? 'contrast(1.1) saturate(1.2)' : 'none',
        }}
      />

      {/* Fallback HTML5 Video if canvas frames are initializing */}
      {!isImagesLoaded && (
        <video
          playsInline
          muted
          autoPlay
          loop
          poster={`/video/clip-${clipIndex}-poster.jpg`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none -z-10"
        >
          <source src={`/video/clip-${clipIndex}.mp4`} type="video/mp4" />
          <source src={`/video/clip-${clipIndex}.webm`} type="video/webm" />
        </video>
      )}

      {/* Atmospheric Vignette & Soft Horizon */}
      <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-void/50 pointer-events-none" />

      {/* Plasma Glow for Descent Chapter */}
      {isDescent && (
        <div
          aria-hidden="true"
          className="absolute inset-0 plasma-glow pointer-events-none mix-blend-screen opacity-70 animate-pulse"
        />
      )}

      {/* Seamless Exit Flash */}
      <div
        ref={flashRef}
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-mars-orange/30 via-white/40 to-mars-gold/30 pointer-events-none opacity-0 transition-opacity"
      />

      {/* Foreground Information Content */}
      <div className="relative z-10 w-full h-full max-w-[1700px] mx-auto px-6 sm:px-14 pt-20 pb-12 flex flex-col justify-between pointer-events-none">
        {/* Top Header Badge */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <span className="px-2.5 py-1 bg-void/80 border border-white/15 text-mars-orange font-mono text-[11px] tracking-widest uppercase">
            {chapterCode}
          </span>
          <span className="text-[11px] font-mono tracking-widest text-bone/60 uppercase">
            {'//'} RECON ORBITAL TELEMETRY
          </span>
        </div>

        {/* Central Masked Monumental Headline */}
        <div ref={headlineRef} className="max-w-4xl pointer-events-auto my-auto py-4">
          <div className="overflow-hidden">
            <h2 className="reveal-text font-display text-5xl sm:text-7xl lg:text-9xl tracking-tight text-bone uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
              {headline}
            </h2>
          </div>
          <div className="overflow-hidden mt-3">
            <p className="reveal-text text-sm sm:text-lg font-body text-bone/80 max-w-xl leading-relaxed">
              {subtext}
            </p>
          </div>
        </div>

        {/* Bottom Telemetry HUD Strip */}
        <div className="w-full pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-6 pointer-events-auto">
          {telemetry && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12 w-full lg:w-auto">
              {Object.entries(telemetry).map(([k, val]) => (
                <div key={k} className="flex flex-col">
                  <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase">
                    {k.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <span className="text-xs sm:text-sm font-mono tracking-wider text-bone font-semibold mt-0.5">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          )}

          {metrics && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12 w-full">
              {metrics.map((m) => (
                <div key={m.label} className="flex flex-col">
                  <span className="text-[10px] font-mono tracking-widest text-bone/40 uppercase">
                    {m.label}
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="font-display text-3xl sm:text-4xl text-mars-gold tracking-tight">
                      {m.value}
                    </span>
                    {m.suffix && (
                      <span className="text-[11px] font-mono text-bone/60">
                        {m.suffix}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tactical Scrubber Counter Indicator */}
          <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-bone/40 uppercase">
            <span>SEQUENCE FRAME</span>
            <span className="text-mars-orange font-bold">
              {String(currentFrameIndex).padStart(2, '0')} / 72
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
