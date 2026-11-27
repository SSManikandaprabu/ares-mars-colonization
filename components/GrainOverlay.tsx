'use client';

import { useEffect, useRef } from 'react';

export function GrainOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = 256);
    let height = (canvas.height = 256);

    const imgData = ctx.createImageData(width, height);
    const buffer32 = new Uint32Array(imgData.data.buffer);
    const len = buffer32.length;

    let frame = 0;
    const render = () => {
      frame++;
      // Render grain every 2nd frame for 30fps retro cinematic cadence and low GPU impact
      if (frame % 2 === 0) {
        for (let i = 0; i < len; i++) {
          if (Math.random() < 0.12) {
            // High frequency white/bone noise pixel
            buffer32[i] = 0x1affffff;
          } else {
            buffer32[i] = 0x00000000;
          }
        }
        ctx.putImageData(imgData, 0, 0);
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {/* Animated 6% Opacity Film Grain Canvas Pattern */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[80] w-full h-full opacity-[0.06] repeat"
        style={{
          imageRendering: 'pixelated',
          backgroundRepeat: 'repeat',
          mixBlendMode: 'screen',
        }}
      />
      {/* Subtle Cinematic Vignette */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[79] vignette-overlay"
      />
    </>
  );
}
