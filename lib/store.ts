import { create } from 'zustand';

interface AresState {
  // Navigation & Chapters
  activeChapter: number;
  setActiveChapter: (chapter: number) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;

  // Sound
  soundEnabled: boolean;
  toggleSound: () => void;
  setSoundEnabled: (enabled: boolean) => void;

  // Preloader
  isLoaded: boolean;
  setIsLoaded: (loaded: boolean) => void;

  // Low-end / mobile sequence mode
  isMobileSeq: boolean;
  setIsMobileSeq: (isMobile: boolean) => void;

  // Reduced motion
  reducedMotion: boolean;
  setReducedMotion: (reduced: boolean) => void;

  // Globe
  selectedSiteId: string;
  setSelectedSiteId: (siteId: string) => void;

  // Colony Hotspot
  activeHotspotId: string | null;
  setActiveHotspotId: (id: string | null) => void;

  // Telemetry HUD data (derived or scroll updated)
  altitudeKm: number;
  velocityKmS: number;
  distanceToMarsMkm: number;
  setTelemetry: (data: { altitudeKm?: number; velocityKmS?: number; distanceToMarsMkm?: number }) => void;

  // FPS & adaptive performance
  fps: number;
  setFps: (fps: number) => void;
  lowPerfMode: boolean;
  setLowPerfMode: (low: boolean) => void;
}

export const useAresStore = create<AresState>((set) => ({
  activeChapter: 0,
  setActiveChapter: (activeChapter) => set({ activeChapter }),
  scrollProgress: 0,
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),

  soundEnabled: false,
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setSoundEnabled: (soundEnabled) => set({ soundEnabled }),

  isLoaded: false,
  setIsLoaded: (isLoaded) => set({ isLoaded }),

  isMobileSeq: false,
  setIsMobileSeq: (isMobileSeq) => set({ isMobileSeq }),

  reducedMotion: false,
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),

  selectedSiteId: 'jezero',
  setSelectedSiteId: (selectedSiteId) => set({ selectedSiteId }),

  activeHotspotId: null,
  setActiveHotspotId: (activeHotspotId) => set({ activeHotspotId }),

  altitudeKm: 0,
  velocityKmS: 0,
  distanceToMarsMkm: 225.4,
  setTelemetry: (data) =>
    set((state) => ({
      altitudeKm: data.altitudeKm !== undefined ? data.altitudeKm : state.altitudeKm,
      velocityKmS: data.velocityKmS !== undefined ? data.velocityKmS : state.velocityKmS,
      distanceToMarsMkm: data.distanceToMarsMkm !== undefined ? data.distanceToMarsMkm : state.distanceToMarsMkm,
    })),

  fps: 60,
  setFps: (fps) => set({ fps }),
  lowPerfMode: false,
  setLowPerfMode: (lowPerfMode) => set({ lowPerfMode }),
}));
