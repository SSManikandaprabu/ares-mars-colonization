'use client';

import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { LANDING_SITES, SEAT_CLASSES } from '@/content/copy';
import { submitReservation, getManifestCount, ReservationPayload } from '@/lib/supabase';
import { BoardingPass } from './BoardingPass';
import { audioManager } from '@/lib/audio';
import { ArrowRight, Check, ShieldCheck, Sparkles } from 'lucide-react';

export function ReserveForm({ initialSiteId }: { initialSiteId?: string }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [site, setSite] = useState(initialSiteId || 'jezero');
  const [seatClass, setSeatClass] = useState('pioneer');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState<ReservationPayload | null>(null);
  const [seatsReserved, setSeatsReserved] = useState(2847);

  useEffect(() => {
    setSeatsReserved(getManifestCount());
  }, []);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF5A1F', '#F5B66B', '#E8E2D9'],
    });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    audioManager.playClick();
    if (step === 1 && (!name.trim() || !email.includes('@'))) return;
    setStep((prev) => Math.min(3, prev + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    audioManager.playClick();
    setIsSubmitting(true);

    const siteObj = LANDING_SITES.find((s) => s.id === site) || LANDING_SITES[0];
    const classObj = SEAT_CLASSES.find((c) => c.id === seatClass) || SEAT_CLASSES[0];

    const result = await submitReservation({
      name: name.trim(),
      email: email.trim(),
      site: siteObj.name,
      seat_class: classObj.name,
    });

    setIsSubmitting(false);

    if (result.success && result.data) {
      setConfirmedReservation(result.data);
      setSeatsReserved((prev) => prev + 1);
      triggerConfetti();
      audioManager.playCountdownBeep(true);
    }
  };

  if (confirmedReservation) {
    return (
      <div className="w-full flex flex-col items-center">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[11px] tracking-widest uppercase mb-3">
            <Check className="w-3.5 h-3.5" />
            <span>EXPEDITION MANIFEST CLEARED</span>
          </div>
          <h3 className="font-display text-4xl sm:text-5xl text-bone tracking-tight uppercase">
            YOUR PASS TO THE RED PLANET.
          </h3>
          <p className="text-xs sm:text-sm font-body text-bone/70 max-w-md mx-auto mt-2">
            Your civilian transit credentials have been recorded. Download or save your digital boarding pass below.
          </p>
        </div>

        <BoardingPass reservation={confirmedReservation} />
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto bg-void/90 border border-white/15 p-6 sm:p-10 backdrop-blur-md relative overflow-hidden">
      {/* Top Waitlist Counter Strip */}
      <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-8">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-mars-orange animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest text-bone/60 uppercase">
            GLOBAL EXPEDITION MANIFEST
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs text-mars-gold font-bold">
            {seatsReserved.toLocaleString()} SEATS RESERVED
          </span>
        </div>
      </div>

      {/* Progress Steps Indicator */}
      <div className="grid grid-cols-3 gap-2 mb-8">
        {[
          { num: 1, label: 'CREDENTIALS' },
          { num: 2, label: 'TOUCHDOWN SITE' },
          { num: 3, label: 'BERTHING CLASS' },
        ].map((s) => (
          <div key={s.num} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[9px] font-mono tracking-widest">
              <span className={step >= s.num ? 'text-mars-orange' : 'text-bone/30'}>
                0{s.num} {'//'} {s.label}
              </span>
            </div>
            <div
              className={`h-[2px] transition-all duration-300 ${
                step >= s.num ? 'bg-mars-orange shadow-[0_0_8px_#FF5A1F]' : 'bg-white/10'
              }`}
            />
          </div>
        ))}
      </div>

      {/* Step 1: Credentials */}
      {step === 1 && (
        <form onSubmit={handleNext} className="space-y-6 animate-fadeIn">
          <div>
            <label className="text-[10px] font-mono tracking-widest text-bone/60 uppercase block mb-2">
              FULL LEGAL PASSENGER NAME *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Elena Rostova"
              className="w-full bg-black/60 border border-white/20 px-4 py-3 text-bone font-mono text-sm focus:border-mars-orange focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="text-[10px] font-mono tracking-widest text-bone/60 uppercase block mb-2">
              COMMUNICATION FREQUENCY (EMAIL) *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="elena@deepspace.org"
              className="w-full bg-black/60 border border-white/20 px-4 py-3 text-bone font-mono text-sm focus:border-mars-orange focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <span className="text-[10px] font-mono tracking-widest text-bone/40 uppercase">
              STEP 01 OF 03
            </span>
            <button
              type="submit"
              data-interactive="true"
              className="flex items-center gap-2 px-6 py-3 bg-mars-orange hover:bg-mars-orange/90 text-void font-mono text-xs font-bold tracking-widest uppercase transition-all shadow-glow"
            >
              <span>CONTINUE TO SECTOR SELECTION</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Step 2: Destination Colony Site */}
      {step === 2 && (
        <form onSubmit={handleNext} className="space-y-6 animate-fadeIn">
          <div>
            <label className="text-[10px] font-mono tracking-widest text-bone/60 uppercase block mb-3">
              SELECT DESTINATION COLONY SECTOR *
            </label>
            <div className="grid grid-cols-1 gap-3">
              {LANDING_SITES.map((s) => (
                <div
                  key={s.id}
                  onClick={() => {
                    audioManager.playHover();
                    setSite(s.id);
                  }}
                  data-interactive="true"
                  className={`p-4 border cursor-pointer transition-all ${
                    site === s.id
                      ? 'bg-mars-orange/10 border-mars-orange shadow-[0_0_15px_rgba(255,90,31,0.2)]'
                      : 'bg-black/40 border-white/15 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg text-bone tracking-tight uppercase">
                      {s.name}
                    </span>
                    <span className="text-[10px] font-mono text-mars-gold font-bold">
                      {s.coordinates}
                    </span>
                  </div>
                  <p className="text-xs font-body text-bone/60 mt-1 line-clamp-1">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setStep(1)}
              data-interactive="true"
              className="text-[10px] font-mono tracking-widest text-bone/50 hover:text-bone uppercase transition-colors"
            >
              &larr; BACK
            </button>
            <button
              type="submit"
              data-interactive="true"
              className="flex items-center gap-2 px-6 py-3 bg-mars-orange hover:bg-mars-orange/90 text-void font-mono text-xs font-bold tracking-widest uppercase transition-all shadow-glow"
            >
              <span>CONTINUE TO CABIN CLASS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Step 3: Seat Class & Submission */}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="space-y-6 animate-fadeIn">
          <div>
            <label className="text-[10px] font-mono tracking-widest text-bone/60 uppercase block mb-3">
              SELECT HABITATION & TRANSIT BERTH CLASS *
            </label>
            <div className="grid grid-cols-1 gap-3">
              {SEAT_CLASSES.map((c) => (
                <div
                  key={c.id}
                  onClick={() => {
                    audioManager.playHover();
                    setSeatClass(c.id);
                  }}
                  data-interactive="true"
                  className={`p-4 border cursor-pointer transition-all ${
                    seatClass === c.id
                      ? 'bg-mars-orange/10 border-mars-orange shadow-[0_0_15px_rgba(255,90,31,0.2)]'
                      : 'bg-black/40 border-white/15 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg text-bone tracking-tight uppercase">
                      {c.name}
                    </span>
                    <span className="text-[10px] font-mono text-mars-orange font-bold uppercase">
                      {c.price}
                    </span>
                  </div>
                  <p className="text-xs font-body text-bone/60 mt-1">
                    {c.perks}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy & Clearance Notice */}
          <div className="flex items-start gap-2.5 p-3 bg-white/5 border border-white/10 text-[10px] font-mono text-bone/60">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              All submissions include comprehensive radiation medical clearance, zero-g training scheduling, and permanent orbital registry.
            </span>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setStep(2)}
              data-interactive="true"
              className="text-[10px] font-mono tracking-widest text-bone/50 hover:text-bone uppercase transition-colors"
            >
              &larr; BACK
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              data-interactive="true"
              className="flex items-center gap-2 px-8 py-3.5 bg-mars-orange hover:bg-mars-orange/90 text-void font-mono text-xs font-bold tracking-widest uppercase transition-all shadow-glow"
            >
              <span>{isSubmitting ? 'GENERATING MANIFEST...' : 'CONFIRM RESERVATION & ISSUE PASS'}</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
