import { Suspense } from 'react';
import Link from 'next/link';
import { HUD } from '@/components/HUD';
import { ReserveForm } from '@/components/ReserveForm';
import { Footer } from '@/components/Footer';
import { BRAND } from '@/content/copy';
import { ArrowLeft } from 'lucide-react';

function ReserveContent({ searchParams }: { searchParams?: { site?: string } }) {
  const site = searchParams?.site;

  return (
    <div className="relative min-h-screen bg-void flex flex-col justify-between pt-24 pb-12">
      <HUD />

      <main className="max-w-4xl w-full mx-auto px-6 py-8 relative z-10">
        {/* Navigation back */}
        <div className="mb-8">
          <Link
            href="/"
            data-interactive="true"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-bone/60 hover:text-mars-orange transition-colors uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO EXPEDITION SCROLLER</span>
          </Link>
        </div>

        {/* Section Title */}
        <div className="text-center mb-10">
          <div className="inline-block px-3 py-1 bg-void/80 border border-white/15 text-mars-orange font-mono text-[11px] tracking-widest uppercase mb-3">
            MISSION MANIFEST RESERVATION
          </div>
          <h1 className="font-display text-5xl sm:text-7xl text-bone tracking-tight uppercase">
            SECURE YOUR PASSAGE.
          </h1>
          <p className="text-sm sm:text-base font-body text-bone/70 max-w-lg mx-auto mt-3">
            {BRAND.tagline} Allocation for Launch Window TMI-04 (Oct 2028) is currently accepting civilian manifests.
          </p>
        </div>

        {/* Reservation Form */}
        <ReserveForm initialSiteId={site} />
      </main>

      <Footer />
    </div>
  );
}

export default function ReservePage({
  searchParams,
}: {
  searchParams?: { site?: string };
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-void" />}>
      <ReserveContent searchParams={searchParams} />
    </Suspense>
  );
}
