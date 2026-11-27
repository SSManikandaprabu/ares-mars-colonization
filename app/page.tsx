'use client';

import { useState } from 'react';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Preloader } from '@/components/Preloader';
import { HUD } from '@/components/HUD';
import { ChapterRail } from '@/components/ChapterRail';
import { CanvasVideoScrub } from '@/components/CanvasVideoScrub';
import { Trajectory } from '@/components/Trajectory';
import { Globe } from '@/components/Globe';
import { ColonyTour } from '@/components/ColonyTour';
import { ReserveForm } from '@/components/ReserveForm';
import { Footer } from '@/components/Footer';
import { CHAPTER_CONTENT } from '@/content/copy';

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <SmoothScroll>
      {/* 0. Preloader Countdown & Ignition Sequence */}
      {showPreloader && (
        <Preloader onComplete={() => setShowPreloader(false)} />
      )}

      {/* Persistent HUD & Mission Navigation */}
      <HUD />
      <ChapterRail />

      <main className="relative w-full bg-void">
        {/* CH-01 LAUNCH (Pinned Canvas/Video Scrub for 150vh) */}
        <CanvasVideoScrub
          clipIndex={1}
          chapterId="launch"
          chapterCode="CH-01"
          headline={CHAPTER_CONTENT.launch.headline}
          subtext={CHAPTER_CONTENT.launch.subtext}
          telemetry={CHAPTER_CONTENT.launch.telemetry}
          pinDistanceVh={150}
        />

        {/* CH-02 ORBIT (Pinned Canvas/Video Scrub for 150vh) */}
        <CanvasVideoScrub
          clipIndex={2}
          chapterId="orbit"
          chapterCode="CH-02"
          headline={CHAPTER_CONTENT.orbit.headline}
          subtext={CHAPTER_CONTENT.orbit.subtext}
          telemetry={CHAPTER_CONTENT.orbit.telemetry}
          pinDistanceVh={150}
        />

        {/* CH-03 TRAJECTORY (Pinned SVG Hohmann Transfer Arc for 150vh) */}
        <Trajectory />

        {/* CH-04 DESCENT (Pinned Plasma Shake Canvas/Video Scrub for 150vh) */}
        <CanvasVideoScrub
          clipIndex={3}
          chapterId="descent"
          chapterCode="CH-04"
          headline={CHAPTER_CONTENT.descent.headline}
          subtext={CHAPTER_CONTENT.descent.subtext}
          telemetry={CHAPTER_CONTENT.descent.telemetry}
          isDescent={true}
          pinDistanceVh={150}
        />

        {/* CH-05 GLOBE (Pinned 3D Interactive Mars & Telemetry for 120vh) */}
        <Globe />

        {/* CH-06 COLONY (Pinned Golden Hour Tour & CAD Hotspots for 160vh) */}
        <ColonyTour />

        {/* CH-07 NIGHTFALL (Pinned Milky Way Colony & Counters for 150vh) */}
        <CanvasVideoScrub
          clipIndex={5}
          chapterId="night"
          chapterCode="CH-07"
          headline={CHAPTER_CONTENT.night.headline}
          subtext={CHAPTER_CONTENT.night.subtext}
          metrics={CHAPTER_CONTENT.night.metrics}
          pinDistanceVh={150}
        />

        {/* CH-08 MANIFEST REGISTRY & BOARDING PASS GENERATOR */}
        <section id="chapter-8" className="relative w-full py-28 px-6 sm:px-14 bg-void hairline-t z-20">
          <div className="max-w-[1700px] mx-auto">
            <div className="text-center mb-12">
              <span className="px-3 py-1 bg-void/80 border border-white/15 text-mars-orange font-mono text-[11px] tracking-widest uppercase">
                {'CH-08 // MANIFEST REGISTRY'}
              </span>
              <h2 className="font-display text-5xl sm:text-7xl text-bone tracking-tight uppercase mt-3">
                CLAIM YOUR SEAT IN HISTORY.
              </h2>
              <p className="text-sm sm:text-base font-body text-bone/70 max-w-lg mx-auto mt-3">
                Secure your berthing allocation on the first civilian colonization expedition to the red planet.
              </p>
            </div>

            <ReserveForm />
          </div>
        </section>

        {/* 9. FOOTER */}
        <Footer />
      </main>
    </SmoothScroll>
  );
}
