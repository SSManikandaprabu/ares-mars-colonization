import Link from 'next/link';
import { BRAND } from '@/content/copy';

export function Footer() {
  return (
    <footer className="relative w-full bg-void hairline-t pt-16 pb-12 px-6 sm:px-14 overflow-hidden">
      {/* Decorative hairline grid glow */}
      <div className="max-w-[1700px] mx-auto flex flex-col justify-between">
        {/* Giant Monumental Wordmark */}
        <div className="border-b border-white/10 pb-12 mb-12">
          <h1 className="font-display text-[18vw] leading-none tracking-tighter text-bone/90 select-none text-center sm:text-left">
            {BRAND.name}
          </h1>
        </div>

        {/* Links & Information Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-mars-orange uppercase block mb-3">
              EXPEDITION
            </span>
            <ul className="space-y-2 text-xs font-mono text-bone/70 uppercase">
              <li><Link href="/#launch" className="hover:text-mars-orange transition-colors">01. Departure Launch</Link></li>
              <li><Link href="/#orbit" className="hover:text-mars-orange transition-colors">02. Orbital Staging</Link></li>
              <li><Link href="/#trajectory" className="hover:text-mars-orange transition-colors">03. Hohmann Passage</Link></li>
              <li><Link href="/#descent" className="hover:text-mars-orange transition-colors">04. Atmospheric Entry</Link></li>
              <li><Link href="/#globe" className="hover:text-mars-orange transition-colors">05. Primary Outposts</Link></li>
            </ul>
          </div>

          <div>
            <span className="text-[10px] font-mono tracking-widest text-mars-orange uppercase block mb-3">
              INFRASTRUCTURE
            </span>
            <ul className="space-y-2 text-xs font-mono text-bone/70 uppercase">
              <li><Link href="/#colony" className="hover:text-mars-orange transition-colors">Geodesic Habitats</Link></li>
              <li><Link href="/#colony" className="hover:text-mars-orange transition-colors">Hydroponic Arboretum</Link></li>
              <li><Link href="/#colony" className="hover:text-mars-orange transition-colors">Nuclear Fission Array</Link></li>
              <li><Link href="/#colony" className="hover:text-mars-orange transition-colors">Methane Refuel Apron</Link></li>
            </ul>
          </div>

          <div>
            <span className="text-[10px] font-mono tracking-widest text-mars-orange uppercase block mb-3">
              MISSION CONTACT
            </span>
            <div className="space-y-2 text-xs font-mono text-bone/70">
              <p>CAPE CANAVERAL / PAD 39C</p>
              <p>ORBITAL DOCK GATEWAY-1</p>
              <p className="text-mars-gold">COMMS@ARES-EXPEDITION.SPACE</p>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-mono tracking-widest text-mars-orange uppercase block mb-3">
              STATUS
            </span>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-mono text-bone font-bold uppercase">
                ALL SYSTEMS OPERATIONAL
              </span>
            </div>
            <p className="text-xs font-body text-bone/60 leading-relaxed">
              {BRAND.tagline} Civilian manifest reservations currently active for Window TMI-04.
            </p>
          </div>
        </div>

        {/* Bottom Credits & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono tracking-widest text-bone/40 uppercase">
          <span>&copy; {new Date().getFullYear()} {BRAND.name} INTERPLANETARY CONSORTIUM</span>
          <span className="text-bone/80 font-semibold">{BRAND.credit}</span>
          <span>HUMANITY&apos;S SECOND HEARTH</span>
        </div>
      </div>
    </footer>
  );
}
