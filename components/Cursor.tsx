'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Detect touch-only screen
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const setDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3' });
    const setDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3' });
    const setRingX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power2.out' });
    const setRingY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      setDotX(e.clientX);
      setDotY(e.clientY);
      setRingX(e.clientX);
      setRingY(e.clientY);

      // Check magnetic target
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('button, a, [data-interactive="true"], input, select');
        setIsHovering(!!interactive);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Precision Center Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] bg-mars-orange rounded-full pointer-events-none z-[100] transition-transform duration-100 ease-out"
        style={{
          transform: isHovering ? 'scale(2.5)' : 'scale(1)',
          boxShadow: isHovering ? '0 0 12px #FF5A1F' : 'none',
        }}
      />

      {/* Lagging Tactical Reticle / Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[99] -ml-4 -mt-4 transition-all duration-300 ease-out"
        style={{
          width: isHovering ? 48 : 32,
          height: isHovering ? 48 : 32,
          marginLeft: isHovering ? -24 : -16,
          marginTop: isHovering ? -24 : -16,
        }}
      >
        <div
          className={`w-full h-full rounded-full border transition-all duration-200 ${
            isHovering
              ? 'border-mars-orange/80 bg-mars-orange/10 scale-100'
              : 'border-bone/30 scale-90'
          }`}
        />
        {/* Subtle crosshair notches on reticle hover */}
        {isHovering && (
          <>
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-mars-orange" />
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-mars-orange" />
            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 w-1.5 bg-mars-orange" />
            <span className="absolute right-0 top-1/2 -translate-y-1/2 h-0.5 w-1.5 bg-mars-orange" />
          </>
        )}
      </div>
    </>
  );
}
