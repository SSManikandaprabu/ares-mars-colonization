import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center p-6 text-center select-none">
      {/* Blinking Warning Beacon */}
      <div className="flex items-center gap-2 px-3 py-1 bg-mars-orange/15 border border-mars-orange text-mars-orange font-mono text-[11px] tracking-widest uppercase mb-6 animate-pulse">
        <span className="w-2 h-2 rounded-full bg-mars-orange" />
        <span>{'ANOMALY CODE // ERR-404'}</span>
      </div>

      {/* Signal Lost Headline */}
      <h1 className="font-display text-7xl sm:text-9xl text-bone tracking-tighter uppercase my-2 drop-shadow-[0_0_35px_rgba(255,90,31,0.3)]">
        SIGNAL LOST.
      </h1>

      <p className="text-sm sm:text-base font-body text-bone/70 max-w-md my-4 leading-relaxed">
        Orbital relay out of line-of-sight. Deep-space telemetry carrier disconnected from requested transponder frequency.
      </p>

      {/* Technical Diagnostic Readout */}
      <div className="my-6 p-4 bg-white/5 border border-white/10 font-mono text-left text-[10px] text-bone/50 space-y-1 w-full max-w-sm">
        <div>&gt; FREQUENCY: 8.4 GHz [CARRIER DROPPED]</div>
        <div>&gt; PACKET LOSS: 100%</div>
        <div>&gt; AZIMUTH: 312.44° // RANGE: 225M KM</div>
        <div className="text-mars-orange">&gt; STATUS: SURFACE RECONNECTION REQUIRED</div>
      </div>

      {/* Return Action */}
      <Link
        href="/"
        data-interactive="true"
        className="px-8 py-3.5 bg-mars-orange hover:bg-mars-orange/90 text-void font-mono text-xs font-bold tracking-widest uppercase transition-all shadow-glow mt-2"
      >
        RE-ESTABLISH ORBITAL CARRIER
      </Link>
    </div>
  );
}
