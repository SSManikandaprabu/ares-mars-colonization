'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useAresStore } from '@/lib/store';
import { CHAPTER_CONTENT } from '@/content/copy';

export function Trajectory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const shipRef = useRef<SVGGElement>(null);

  const { setActiveChapter, reducedMotion } = useAresStore();
  const [telemetry, setTelemetry] = useState({
    day: 0,
    distanceKm: 0,
    velocity: 28.4,
    latencyMin: 0.2,
  });

  const content = CHAPTER_CONTENT.trajectory;

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    const ship = shipRef.current;
    if (!container || !path || !ship) return;

    const pathLength = path.getTotalLength();
    path.style.strokeDasharray = `${pathLength}`;
    path.style.strokeDashoffset = `${pathLength}`;

    const ctx = gsap.context(() => {
      // Pin trajectory stage and scrub transfer route for 150vh
      ScrollTrigger.create({
        trigger: container,
        pin: true,
        start: 'top top',
        end: '+=150%',
        scrub: 0.3,
        onUpdate: (self) => {
          const progress = self.progress;

          // Draw orbital arc
          if (!reducedMotion) {
            path.style.strokeDashoffset = `${pathLength * (1 - progress)}`;

            // Position ship at exact curve tangent
            const point = path.getPointAtLength(progress * pathLength);
            const nextPoint = path.getPointAtLength(Math.min(pathLength, (progress + 0.01) * pathLength));
            const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * (180 / Math.PI);

            gsap.set(ship, {
              x: point.x,
              y: point.y,
              rotation: angle,
              transformOrigin: 'center center',
            });
          }

          // Compute live interplanetary metrics
          const currentDay = Math.floor(progress * 182);
          const distMillionKm = (progress * 225.4).toFixed(1);
          const vel = (28.4 - progress * 4.2).toFixed(1);
          const commLatency = (0.2 + progress * 14.1).toFixed(1);

          setTelemetry({
            day: currentDay,
            distanceKm: parseFloat(distMillionKm),
            velocity: parseFloat(vel),
            latencyMin: parseFloat(commLatency),
          });
        },
      });

      // Update chapter in store
      ScrollTrigger.create({
        trigger: container,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) setActiveChapter(3);
        },
      });
    }, container);

    return () => ctx.revert();
  }, [reducedMotion, setActiveChapter]);

  return (
    <section
      ref={containerRef}
      id="trajectory"
      className="relative w-full h-screen bg-void select-none overflow-hidden"
    >
      {/* Pinned Viewport Stage */}
      <div className="w-full h-full flex flex-col justify-between px-6 sm:px-14 pt-20 pb-12">
        {/* Subtle Background Tactical Grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #E8E2D9 1px, transparent 1px), linear-gradient(to bottom, #E8E2D9 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* Top Header */}
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 max-w-[1700px] w-full mx-auto">
          <div>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 bg-white/5 border border-white/10 text-mars-orange font-mono text-[11px] tracking-widest uppercase">
                {'CH-03 // NAVIGATION'}
              </span>
              <span className="text-[11px] font-mono tracking-widest text-bone/50 uppercase">
                HOHMANN TRANSFER ORBIT
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-bone tracking-tight uppercase mt-3">
              {content.headline}
            </h2>
            <p className="text-xs sm:text-sm font-body text-bone/70 max-w-lg mt-1">
              {content.subtext}
            </p>
          </div>

          {/* Real-time Interplanetary Flight Telemetry Card */}
          <div className="bg-void/80 border border-white/15 p-4 sm:p-5 flex flex-col gap-3 min-w-[280px]">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-bone/40 border-b border-white/10 pb-2 uppercase">
              <span>EXPEDITION ETA</span>
              <span className="text-mars-orange font-bold">
                {182 - telemetry.day} DAYS REMAINING
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                  DIST. TRAVERSED
                </span>
                <span className="font-mono text-sm sm:text-base text-bone font-semibold">
                  {telemetry.distanceKm}M KM
                </span>
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                  HELIOCENTRIC VEL.
                </span>
                <span className="font-mono text-sm sm:text-base text-bone font-semibold">
                  {telemetry.velocity} KM/S
                </span>
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                  MISSION ELAPSED
                </span>
                <span className="font-mono text-sm sm:text-base text-mars-gold font-semibold">
                  T+{telemetry.day} DAYS
                </span>
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-widest text-bone/40 uppercase block">
                  COMMS LATENCY
                </span>
                <span className="font-mono text-sm sm:text-base text-bone font-semibold">
                  {telemetry.latencyMin} MINS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center SVG Orbital Map Stage */}
        <div className="relative w-full h-[55vh] max-w-[1700px] mx-auto flex items-center justify-center">
          <svg
            viewBox="0 0 1200 500"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="orbitGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1B3A4B" />
                <stop offset="50%" stopColor="#F5B66B" />
                <stop offset="100%" stopColor="#FF5A1F" />
              </linearGradient>

              <filter id="glow-orange" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>

              <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Inactive Dashed Guide Path */}
            <path
              d="M 120 400 C 350 400, 600 300, 1080 120"
              fill="none"
              stroke="rgba(232, 226, 217, 0.1)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />

            {/* Active Transfer Arc Drawn on Scroll */}
            <path
              ref={pathRef}
              d="M 120 400 C 350 400, 600 300, 1080 120"
              fill="none"
              stroke="url(#orbitGrad)"
              strokeWidth="3.5"
              filter="url(#glow-orange)"
            />

            {/* Earth Marker */}
            <g transform="translate(120, 400)">
              <circle r="22" fill="#1B3A4B" opacity="0.3" filter="url(#glow-blue)" />
              <circle r="12" fill="#3B82F6" />
              <circle r="4" fill="#93C5FD" />
              <text
                x="0"
                y="38"
                textAnchor="middle"
                fill="#E8E2D9"
                fontSize="11"
                fontFamily="var(--font-mono)"
                letterSpacing="0.2em"
              >
                EARTH (SOL III)
              </text>
            </g>

            {/* Mars Marker */}
            <g transform="translate(1080, 120)">
              <circle r="26" fill="#FF5A1F" opacity="0.25" filter="url(#glow-orange)" />
              <circle r="14" fill="#FF5A1F" />
              <circle r="5" fill="#FED7AA" />
              <text
                x="0"
                y="-26"
                textAnchor="middle"
                fill="#FF5A1F"
                fontSize="11"
                fontWeight="bold"
                fontFamily="var(--font-mono)"
                letterSpacing="0.2em"
              >
                MARS (DESTINATION)
              </text>
            </g>

            {/* Midcourse Correction Waypoint */}
            <g transform="translate(560, 310)">
              <circle r="4" fill="#F5B66B" />
              <circle r="10" fill="none" stroke="#F5B66B" strokeWidth="1" strokeDasharray="3 3" />
              <text
                x="0"
                y="-18"
                textAnchor="middle"
                fill="#F5B66B"
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="0.15em"
              >
                {'MIDCOURSE BURN // T+90D'}
              </text>
            </g>

            {/* Tactical Starship Carrier Marker */}
            <g ref={shipRef} transform="translate(120, 400)">
              {/* Thrust plume glow */}
              <circle r="6" fill="#FF5A1F" opacity="0.8" filter="url(#glow-orange)" />
              {/* Futuristic Chevron Body */}
              <polygon
                points="-10,-8 14,0 -10,8 -5,0"
                fill="#E8E2D9"
                stroke="#FF5A1F"
                strokeWidth="1.5"
              />
            </g>
          </svg>
        </div>

        {/* Bottom Waypoint Cards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-[1700px] w-full mx-auto">
          {content.waypoints.map((wp, i) => (
            <div
              key={wp.id}
              className="bg-black/60 border border-white/10 p-4 transition-colors hover:border-mars-orange/40"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-mono text-mars-orange font-bold">
                  0{i + 1}
                </span>
                <span className="text-xs font-mono font-bold tracking-widest text-bone uppercase">
                  {wp.name}
                </span>
              </div>
              <p className="text-xs font-body text-bone/60 leading-relaxed">{wp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
