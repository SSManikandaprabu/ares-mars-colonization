'use client';

import { CHAPTERS } from '@/content/copy';
import { useAresStore } from '@/lib/store';
import { audioManager } from '@/lib/audio';

export function ChapterRail() {
  const { activeChapter, isLoaded } = useAresStore();

  if (!isLoaded) return null;

  const scrollToChapter = (chapterId: string) => {
    audioManager.playClick();
    const targetElement = document.getElementById(chapterId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Mission Chapter Navigation"
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-end gap-3 pointer-events-auto"
    >
      {/* Background Vertical Guide Hairline */}
      <div className="absolute right-2 top-0 bottom-0 w-[1px] bg-white/10 -z-10" />

      {CHAPTERS.slice(1).map((ch, idx) => {
        const chapterIdx = idx + 1;
        const isActive = activeChapter === chapterIdx;
        const targetId = ch.id === 'reserve' ? 'chapter-8' : ch.id;

        return (
          <button
            key={ch.id}
            onClick={() => scrollToChapter(targetId)}
            onMouseEnter={() => audioManager.playHover()}
            data-interactive="true"
            className="group flex items-center gap-3 py-1 text-right focus:outline-none"
            aria-label={`Jump to ${ch.title}`}
          >
            {/* Chapter title reveal on hover or active */}
            <span
              className={`text-[10px] font-mono tracking-widest uppercase transition-all duration-200 ${
                isActive
                  ? 'text-mars-orange opacity-100 translate-x-0'
                  : 'text-bone/40 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
              }`}
            >
              {ch.code} {ch.title}
            </span>

            {/* Marker Dot / Bar */}
            <div className="relative flex items-center justify-center w-4 h-4">
              <span
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-mars-orange shadow-[0_0_10px_#FF5A1F]'
                    : 'w-1 h-1 bg-white/30 group-hover:w-2 group-hover:h-2 group-hover:bg-bone'
                }`}
              />
            </div>
          </button>
        );
      })}
    </nav>
  );
}
