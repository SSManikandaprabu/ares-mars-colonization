# ARES // The Next Home Is Waiting

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-r160-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-green?style=for-the-badge&logo=greensock)](https://greensock.com/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-orange?style=for-the-badge)](https://lenis.darkroom.engineering/)

> **ARES** is an Awwwards Site-of-the-Day-level cinematic scroll experience for a fictional Mars colonization syndicate. Every pixel, transition, audio frequency, and interaction is engineered to feel calm, deliberate, documentary, and blistering fast.

---

## ✦ Brand & Design Identity

- **Tagline**: *"The next home is waiting."*
- **Tone**: Calm, authoritative, documentary. Minimal copy, monumental typography, high-density telemetry.
- **Palette**:
  - `Void` (`#050505`): Deep interplanetary space
  - `Bone` (`#E8E2D9`): Primary typographic contrast
  - `Mars Orange` (`#FF5A1F`): Strategic accents, HUD data, and thermal boundaries
  - `Gold` (`#F5B66B`): Chronometer telemetry & mission milestones
  - `Teal Shadow` (`#1B3A4B`): Cold cosmic shadow depth
- **Typography**:
  - Display: `Anton` (condensed grotesk, tight tracking, uppercase)
  - Body: `Inter` (neutral, balanced documentary prose)
  - Data / HUD: `JetBrains Mono` (real-time telemetry and navigation data)
- **Texture**:
  - Procedural film grain overlay running on a 2D canvas at 6% opacity
  - Soft radial edge vignette and hairline 1px borders

---

## ⚡ Technical Architecture & Scroll Engine

### 1. 60–120 FPS Canvas Sequence Scrubbing (`CanvasVideoScrub`)
Traditional `<video.currentTime>` scrubbing in browsers frequently drops frames, encounters keyframe decode latency, and locks GPU pipelines on Windows/Chromium.  
ARES solves this by implementing an **instantaneous 2D HTML5 Canvas image sequence scrubber**:
- 72 high-density WebP sequence frames extracted per chapter (`/public/seq/clip-N/frame-*.webp`).
- Preloaded in memory and rendered on canvas via `ctx.drawImage` synchronously mapped to GSAP ScrollTrigger scrub progress.
- 0ms decode latency, locked 60–120 FPS, with zero black flashes or seeking stutter.

### 2. Independent GSAP-Pinned Chapters (`pin: true`)
- Rather than relying on fragile CSS `position: sticky` (which breaks when parent overflow properties are applied), each chapter acts as a clean, self-contained pinned stage.
- Built-in pin-spacers lock the viewport across the required scroll distance (150vh each, totaling ~1,000vh master scroll length) before smoothly releasing into the next scene.

### 3. Lenis Smooth Scroll Engine
- Lenis runs with a 0.9s duration and 1.05x wheel multiplier for crisp, responsive inertia.
- Synced directly to GSAP's ticker:
  ```ts
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  ```

### 4. Web Audio Space Synthesizer
- Fully procedural deep-space synthesizer using the **Web Audio API** with zero external audio assets required.
- Features a 55Hz sub-bass sine drone, detuned sawtooth and triangle pad oscillators (110Hz / 164.8Hz), custom pink noise cosmic hiss, low-pass filter opening as the mission progresses, hover micro-ticks, and ignition countdown beeps.

---

## 🪐 The Mission Chapters

| Chapter | Code | Height | Visuals & Interactive Behavior |
| :--- | :--- | :--- | :--- |
| **0. Preloader** | `CH-00` | Fullscreen | Telemetry countdown 10 to 0 with real-time buffer progress, ignition audio pulse, and `sessionStorage` visit skip. |
| **1. Launch** | `CH-01` | `150vh` | Full-bleed rocket lift-off scrub, masked headline reveal (`WE ARE LEAVING.`), altitude and velocity acceleration. |
| **2. Orbit** | `CH-02` | `150vh` | Low Earth orbit scrub (`ONE PLANET WAS NEVER ENOUGH.`), 412 km orbital parking altitude, countdown to Mars in millions of km. |
| **3. Trajectory** | `CH-03` | `150vh` | Interactive SVG Hohmann transfer ellipse drawn on scroll (`stroke-dashoffset`), tactical starship chevron following curve tangent, live interplanetary flight ETA. |
| **4. Descent** | `CH-04` | `150vh` | Hypersonic atmospheric entry capsule scrub with **2px physical plasma screen shake**, orange heat glow, and hypersonic telemetry (`MACH 27`). |
| **5. Globe** | `CH-05` | `120vh` | Full 3D interactive React Three Fiber Mars with atmospheric Fresnel rim shader, starfield, terminator lighting, and 3 clickable landing sites (*Jezero*, *Olympus*, *Valles*) with camera fly-to and telemetry side panel. |
| **6. Colony** | `CH-06` | `160vh` | Golden hour dome colony tour with 4 interactive CAD wireframe hotspots (*Habitat Alpha*, *Hydroponic Arboretum*, *Compact Fission Grid*, *Launch Bay*). |
| **7. Nightfall** | `CH-07` | `150vh` | Milky Way colony canvas scrub with animated population & dome counters (`10,000+` target colonists). |
| **8. Manifest** | `CH-08` | Dynamic | Multi-step booking flow, Supabase integration with local fallback, confetti celebration, and an exportable **1080x1350 Boarding Pass** with QR code and PNG download. |
| **9. Footer** | `CH-09` | Static | Monumental wordmark, mission coordinates, and credit line: *Fictional project by Mani*. |

---

## 🛠️ Video Encoding & Frame Extraction

Scripts are provided to re-encode raw 8-second MP4s into faststart keyframe-dense streams (`-g 6`) and extract 72-frame WebP sequences:

### Windows PowerShell
```powershell
# Re-encode videos (H.264 -g 6 + WebM VP9 + Posters)
.\scripts\encode.ps1

# Extract 72 WebP frames per clip for instant canvas scrubbing
.\scripts\extract-frames.ps1
```

### Bash / Linux / macOS
```bash
chmod +x scripts/*.sh
./scripts/encode.sh
./scripts/extract-frames.sh
```

---

## ⚙️ Environment Variables (Optional)

Create a `.env.local` file to connect your Supabase database:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
*Note: If no Supabase environment variables are provided, ARES automatically falls back to its built-in resilient local storage so the entire reservation flow, seat allocations, and boarding pass downloads remain 100% operational.*

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Run the development server
npm run dev

# 3. Build for production
npm run build

# 4. Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to view the expedition.

---

## 🌐 Deploying to Vercel

```bash
npx vercel --prod
```

Or connect the GitHub repository directly to Vercel. Next.js 14 App Router, dynamic 3D R3F components with SSR guards, and optimized static WebP assets deploy natively with zero configuration.

---

## 👨‍🚀 Credits

**Fictional project by Mani**  
Built as a flagship portfolio piece demonstrating high-performance web graphics, smooth-scrolling engines, and immersive interactive design.
