'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useAresStore } from '@/lib/store';

interface VideoSceneProps {
  clipIndex: number; // 1 to 5
  chapterId: string;
  chapterCode: string;
  headline: string;
  subtext: string;
  telemetry?: Record<string, string>;
  isDescent?: boolean; // triggers plasma shake + orange heat glow
  metrics?: { label: string; value: string; suffix?: string }[];
}

export function VideoScene({
  clipIndex,
  chapterId,
  chapterCode,
  headline,
  subtext,
  telemetry,
  isDescent = false,
  metrics,
}: VideoSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  const { isMobileSeq, reducedMotion, setActiveChapter } = useAresStore();
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [useCanvas, setUseCanvas] = useState(false);

  // Mobile / Low-end device sequence frame loader
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    if (isMobile || isMobileSeq) {
      setUseCanvas(true);
      const loadedImages: HTMLImageElement[] = [];
      const totalFrames = 72;
      for (let i = 1; i <= totalFrames; i++) {
        const img = new window.Image();
        const frameNum = String(i).padStart(3, '0');
        img.src = `/seq/clip-${clipIndex}/frame-${frameNum}.webp`;
        loadedImages.push(img);
      }
      setFrames(loadedImages);
    }
  }, [clipIndex, isMobileSeq]);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const text = textRef.current;
    const flash = flashRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // 1. Text entrance animation masked from below
      if (text) {
        gsap.fromTo(
          text.querySelectorAll('.reveal-line'),
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // 2. Video Scrubbing via ScrollTrigger
      if (!reducedMotion) {
        if (!useCanvas && video) {
          const onVideoLoaded = () => {
            const dur = video.duration || 8;
            ScrollTrigger.create({
              trigger: container,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.4,
              onUpdate: (self) => {
                const targetTime = self.progress * dur;
                const vid = video as HTMLVideoElement;
                if (typeof (vid as any).fastSeek === 'function') {
                  (vid as any).fastSeek(targetTime);
                } else {
                  vid.currentTime = targetTime;
                }
              },
            });
          };

          if (video.readyState >= 1) {
            onVideoLoaded();
          } else {
            video.addEventListener('loadedmetadata', onVideoLoaded, { once: true });
          }
        } else if (useCanvas && canvas && frames.length > 0) {
          const cCtx = canvas.getContext('2d');
          ScrollTrigger.create({
            trigger: container,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
            onUpdate: (self) => {
              const frameIdx = Math.min(
                frames.length - 1,
                Math.floor(self.progress * frames.length)
              );
              const img = frames[frameIdx];
              if (img && img.complete && cCtx) {
                cCtx.drawImage(img, 0, 0, canvas.width, canvas.height);
              }
            },
          });
        }
      }

      // 3. Chapter Transition Exit Flash & Warm Lens Glow
      if (flash) {
        ScrollTrigger.create({
          trigger: container,
          start: 'bottom 90%',
          end: 'bottom 50%',
          scrub: true,
          onUpdate: (self) => {
            if (self.progress > 0.8) {
              gsap.to(flash, { opacity: (self.progress - 0.8) * 4, duration: 0.1 });
            } else {
              gsap.to(flash, { opacity: 0, duration: 0.1 });
            }
          },
        });
      }

      // 4. Update Global Active Chapter in Store
      ScrollTrigger.create({
        trigger: container,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) {
            const chapterNum = parseInt(chapterCode.replace('CH-0', ''), 10) || 1;
            setActiveChapter(chapterNum);
          }
        },
      });
    }, container);

    return () => ctx.revert();
  }, [useCanvas, frames, reducedMotion, clipIndex, chapterCode, setActiveChapter]);

  return (
    <section
      ref={containerRef}
      id={chapterId}
      className="relative w-full h-[180vh] bg-void"
    >
      {/* Sticky Fullscreen Stage (Pinned Scrubber) */}
      <div
        className={`sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center ${
          isDescent ? 'animate-plasma-shake' : ''
        }`}
      >
        {/* Background Visual Medium (Video or Canvas Sequence) */}
        {!useCanvas ? (
          <video
            ref={videoRef}
            playsInline
            muted
            preload="auto"
            poster={`/video/clip-${clipIndex}-poster.jpg`}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          >
            <source src={`/video/clip-${clipIndex}.mp4`} type="video/mp4" />
            <source src={`/video/clip-${clipIndex}.webm`} type="video/webm" />
          </video>
        ) : (
          <canvas
            ref={canvasRef}
            width={960}
            height={540}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />
        )}

        {/* Fallback Poster image for low-end or reduced motion */}
        {reducedMotion && (
          <div className="absolute inset-0 -z-10">
            <Image
              src={`/video/clip-${clipIndex}-poster.jpg`}
              alt={headline}
              fill
              priority
              className="object-cover"
            />
          </div>
        )}

        {/* Cinematic Vignette & Color Grading Grade */}
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/70 pointer-events-none" />

        {/* Plasma Heat Glow Vignette during Atmospheric Re-entry */}
        {isDescent && (
          <div
            aria-hidden="true"
            className="absolute inset-0 plasma-glow pointer-events-none mix-blend-screen opacity-70 animate-pulse"
          />
        )}

        {/* Iris Wipe / Light Flash on Chapter Transition */}
        <div
          ref={flashRef}
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-mars-orange/20 via-white/40 to-mars-gold/20 pointer-events-none opacity-0 transition-opacity"
        />

        {/* Foreground Content Layer */}
        <div
          ref={textRef}
          className="relative z-10 w-full max-w-[1700px] mx-auto px-6 sm:px-12 pointer-events-none flex flex-col justify-between h-[80vh]"
        >
          {/* Top Code Badge */}
          <div className="reveal-line flex items-center gap-3">
            <span className="px-2.5 py-1 bg-void/80 border border-white/15 text-mars-orange font-mono text-[11px] tracking-widest uppercase">
              {chapterCode}
            </span>
            <span className="text-[11px] font-mono tracking-widest text-bone/60 uppercase">
              {'// RECON PASS CONFIRMED'}
            </span>
          </div>

          {/* Central Monumental Headline */}
          <div className="max-w-4xl">
            <h2 className="reveal-line font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-bone uppercase drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
              {headline}
            </h2>
            <p className="reveal-line text-sm sm:text-lg font-body text-bone/80 mt-4 max-w-xl leading-relaxed">
              {subtext}
            </p>
          </div>

          {/* Bottom HUD Telemetry or Metrics Strip */}
          <div className="reveal-line w-full pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-6 pointer-events-auto">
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
          </div>
        </div>
      </div>
    </section>
  );
}
