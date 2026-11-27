'use client';

import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from '@/lib/gsap';
import { LANDING_SITES, LandingSite } from '@/content/copy';
import { useAresStore } from '@/lib/store';
import { audioManager } from '@/lib/audio';

// Convert lat/lng on a sphere to 3D Cartesian coordinates
function latLngToVector3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

// Procedural Martian surface texture generator (Iron oxide plains, dark volcanic basalt, white polar caps)
function createMarsTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Base red-orange regolith
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#ECEAE0'); // North polar ice cap
  grad.addColorStop(0.12, '#B44E28');
  grad.addColorStop(0.35, '#8C381E');
  grad.addColorStop(0.5, '#5C2212'); // Dark volcanic basalt
  grad.addColorStop(0.75, '#9C3E20');
  grad.addColorStop(0.88, '#B44E28');
  grad.addColorStop(1, '#ECEAE0'); // South polar ice cap
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Procedural craters and geological ridges
  for (let i = 0; i < 400; i++) {
    const cx = Math.random() * 1024;
    const cy = 60 + Math.random() * 392;
    const cr = 2 + Math.random() * 18;
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(50, 18, 10, 0.45)' : 'rgba(215, 115, 60, 0.3)';
    ctx.fill();
  }

  // Canyon rift simulation (Valles Marineris scar)
  ctx.strokeStyle = 'rgba(30, 10, 5, 0.6)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(350, 270);
  ctx.bezierCurveTo(450, 260, 550, 290, 650, 275);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// Atmosphere Fresnel Rim Glow Shader Material
const AtmosphereShader = {
  uniforms: {
    color: { value: new THREE.Color('#FF5A1F') },
  },
  vertexShader: `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 color;
    varying vec3 vNormal;
    void main() {
      float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.2);
      gl_FragColor = vec4(color, intensity * 0.7);
    }
  `,
};

function MarsSphere({
  onSelectSite,
  selectedSiteId,
}: {
  onSelectSite: (site: LandingSite) => void;
  selectedSiteId: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => (typeof window !== 'undefined' ? createMarsTexture() : null), []);
  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: AtmosphereShader.vertexShader,
        fragmentShader: AtmosphereShader.fragmentShader,
        uniforms: AtmosphereShader.uniforms,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
      }),
    []
  );

  // Slow continuous planetary axial rotation
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group>
      {/* Primary Mars Sphere */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.88}
          metalness={0.12}
          color="#D86030"
        />

        {/* Surface Landing Site Hotspot Markers */}
        {LANDING_SITES.map((site) => {
          const coords = latLngToVector3(site.lat, site.lng, 2.52);
          const isSelected = selectedSiteId === site.id;

          return (
            <group key={site.id} position={coords}>
              <Html distanceFactor={12} position={[0, 0, 0]} center>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    audioManager.playClick();
                    onSelectSite(site);
                  }}
                  onMouseEnter={() => audioManager.playHover()}
                  aria-label={`Landing Site ${site.name}`}
                  data-interactive="true"
                  className={`group relative flex items-center justify-center p-2 rounded-full cursor-pointer transition-all duration-300 ${
                    isSelected ? 'scale-125' : 'hover:scale-110'
                  }`}
                >
                  {/* Outer Pulsing Radar Ring */}
                  <span
                    className={`absolute inset-0 rounded-full animate-ping ${
                      isSelected ? 'bg-mars-orange/60' : 'bg-mars-gold/30'
                    }`}
                  />
                  {/* Center Dot */}
                  <span
                    className={`relative w-3 h-3 rounded-full border-2 transition-colors ${
                      isSelected
                        ? 'bg-mars-orange border-bone shadow-[0_0_12px_#FF5A1F]'
                        : 'bg-void border-mars-orange group-hover:bg-mars-orange'
                    }`}
                  />
                  {/* Floating Tag */}
                  <div
                    className={`absolute left-5 top-1/2 -translate-y-1/2 px-2 py-0.5 whitespace-nowrap bg-void/90 border text-[9px] font-mono tracking-widest uppercase pointer-events-none transition-all ${
                      isSelected
                        ? 'border-mars-orange text-bone opacity-100'
                        : 'border-white/20 text-bone/60 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {site.name}
                  </div>
                </button>
              </Html>
            </group>
          );
        })}
      </mesh>

      {/* Atmospheric Rim Glow */}
      <mesh scale={[1.12, 1.12, 1.12]}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <primitive object={atmosphereMaterial} attach="material" />
      </mesh>
    </group>
  );
}

function CameraRig({
  selectedSite,
}: {
  selectedSite: LandingSite;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  // Camera fly-to when selectedSite changes
  useMemo(() => {
    if (typeof window === 'undefined') return;
    const target = latLngToVector3(selectedSite.lat, selectedSite.lng, 4.8);

    gsap.to(camera.position, {
      x: target[0],
      y: target[1] + 0.3,
      z: target[2],
      duration: 1.6,
      ease: 'power3.inOut',
    });
  }, [camera, selectedSite]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      minDistance={3.6}
      maxDistance={7.5}
      rotateSpeed={0.6}
      dampingFactor={0.06}
      enableDamping
    />
  );
}

export default function MarsCanvas({
  selectedSite,
  onSelectSite,
}: {
  selectedSite: LandingSite;
  onSelectSite: (site: LandingSite) => void;
}) {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 1.2, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Deep Space Starfield */}
        <Stars radius={100} depth={50} count={3500} factor={4} saturation={0} fade speed={1} />

        {/* Lighting: Sunlight + Ambient Dark Void Fill */}
        <ambientLight intensity={0.25} />
        <directionalLight position={[6, 3, 5]} intensity={1.8} color="#FFF5EB" />
        <pointLight position={[-8, -4, -6]} intensity={0.15} color="#1B3A4B" />

        <MarsSphere
          onSelectSite={onSelectSite}
          selectedSiteId={selectedSite.id}
        />

        <CameraRig selectedSite={selectedSite} />
      </Canvas>
    </div>
  );
}
