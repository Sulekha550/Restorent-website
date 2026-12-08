import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { SpotLight, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { BRAND_INFO } from '../../data/restaurantData';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Materials ---------- */
const plateMaterial = new THREE.MeshStandardMaterial({
  color: 0xf5f1e9,
  roughness: 0.45,
  metalness: 0.12,
});
const rimMaterial = new THREE.MeshStandardMaterial({
  color: 0x8b7355,
  roughness: 0.5,
  metalness: 0.35,
});
const foodMaterial = new THREE.MeshStandardMaterial({
  color: 0xd97724,
  roughness: 0.55,
  metalness: 0.25,
});
const herbMaterial = new THREE.MeshStandardMaterial({
  color: 0x2d5a3c,
  roughness: 0.7,
  metalness: 0.05,
});

/* ---------- Ceramic Plate ---------- */
function CeramicPlate() {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.7, 0.18, 64]} />
        <plateMaterial />
      </mesh>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.82, 0.06, 64]} position={[0, 0.12, 0]} />
        <rimMaterial />
      </mesh>
    </group>
  );
}

/* ---------- Food centerpiece ---------- */
function FoodCenterpiece() {
  return (
    <group position={[0, 0.22, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.52, 32, 32]} />
        <foodMaterial />
      </mesh>
      <mesh castShadow position={[0.18, 0.3, 0.18]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color={0xf6aa28} roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh castShadow position={[-0.18, 0.26, -0.12]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color={0xd97724} roughness={0.35} metalness={0.35} />
      </mesh>
      {[1, 2, 3].map((i) => (
        <mesh
          key={i}
          castShadow
          position={[Math.cos((i / 3) * Math.PI * 2) * 0.42, 0.26, Math.sin((i / 3) * Math.PI * 2) * 0.42]}
          rotation={[Math.random(), Math.random(), 0]}
        >
          <cylinderGeometry args={[0.16, 0.03, 16]} />
          <meshStandardMaterial color={0x5c4436} roughness={0.6} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Floating herbs ---------- */
function FloatingHerbs() {
  const refs = useRef(
    Array.from({ length: prefersReduced ? 4 : 8 }, () => ({
      ref: null,
      phase: Math.random() * Math.PI * 2,
    }))
  );
  useFrame((state) => {
    refs.current.forEach(({ ref, phase }, i) => {
      if (!ref.current) return;
      const t = state.clock.getElapsedTime() + phase;
      ref.current.position.y = 0.45 + Math.sin(t * 0.6 + i) * 0.12;
      ref.current.position.x = Math.cos(t * 0.4 + i) * 0.35;
      ref.current.position.z = Math.sin(t * 0.3 + i) * 0.35;
      ref.current.rotation.z = t * 0.5;
    });
  });
  return (
    <group>
      {refs.current.map((_, i) => (
        <mesh
          key={i}
          ref={refs.current[i].ref}
          castShadow
          position={[Math.cos((i / refs.current.length) * Math.PI * 2) * 0.5, 0.45, Math.sin((i / refs.current.length) * Math.PI * 2) * 0.5]}
        >
          <coneGeometry args={[0.11, 0.28, 6]} />
          <herbMaterial />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Falling ingredient particles ---------- */
function FallingParticles() {
  const meshRef = useRef(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const positions = meshRef.current.geometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
      positions[i + 1] -= 0.015;
      if (positions[i + 1] < -2) positions[i + 1] = 3;
      positions[i] += Math.sin(t + i) * 0.005;
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });
  const count = prefersReduced ? 24 : 70;
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 6;
    positions[i * 3 + 1] = Math.random() * 6 - 1;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    sizes[i] = Math.random() * 0.06 + 0.02;
  }
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        transparent
        sizeAttenuation
        color={0xe5a93b}
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- Steam ---------- */
function Steam() {
  const refs = useRef(
    Array.from({ length: prefersReduced ? 3 : 6 }, () => ({
      ref: null,
      phase: Math.random() * Math.PI * 2,
    }))
  );
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    refs.current.forEach(({ ref, phase }, i) => {
      if (!ref.current) return;
      const y = (t * 0.25 + phase * 0.7) % 1.4;
      ref.current.position.set(
        Math.cos(t * 0.3 + i) * 0.25,
        y,
        Math.sin(t * 0.2 + i) * 0.25
      );
      ref.current.scale.setScalar(0.6 + y * 0.5);
      ref.current.material.opacity = Math.max(0, 0.5 - y * 0.35);
    });
  });
  return (
    <group position={[0, 0.55, -0.4]}>
      {refs.current.map((_, i) => (
        <mesh
          key={i}
          ref={refs.current[i].ref}
          position={[0, i * 0.22, 0]}
          scale={0.5}
        >
          <cylinderGeometry args={[0.14, 0.3, 8]} />
          <meshStandardMaterial
            color={0xffffff}
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Dust particles ---------- */
function DustParticles() {
  const meshRef = useRef(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const positions = meshRef.current.geometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += Math.cos(t + i * 0.7) * 0.004;
      positions[i + 2] += Math.sin(t * 0.7 + i) * 0.004;
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });
  const count = prefersReduced ? 16 : 40;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = Math.random() * 4 - 2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        transparent
        sizeAttenuation
        color={0xd9b89c}
        size={0.03}
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- Reflection plane ---------- */
function ReflectionPlane() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.1, 0]}
      scale={6, 6, 6}
    >
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial
        color={0x1e1510}
        transparent
        opacity={0.35}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

/* ---------- Error Boundary for 3D canvas ---------- */
class CanvasErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-[#0b0a09] text-white">
          <p className="text-center px-4">3D scene unavailable — fallback displayed.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
export default function Hero3D({ onOpenReservation }) {
  const prefersReducedMotion = useReducedMotion();
  const scrollProgress = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#hero-3d',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    tl.to(scrollProgress, { value: 1, duration: 1 }, 0);
    tl.to('#hero-3d .hero-overlay', { opacity: 0, duration: 0.8 }, 0.1);
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [prefersReducedMotion]);

  const handleClickReserve = () => {
    if (onOpenReservation) onOpenReservation();
  };

  return (
    <section
      id="hero-3d"
      className="relative min-h-screen w-full overflow-hidden bg-[#0b0a09] text-white"
    >
      <canvas
        className="absolute inset-0 w-full h-full block"
        shadows
        camera={{ position: [0, 1.6, 3.6], fov: 45 }}
        fog={{ color: 0x0b0a09, near: 2, far: 9 }}
        gl={{ toneMapping: THREE.ReinhardToneMapping, antialias: true, alpha: true, premultipliedAlpha: false }}
      >
        <SpotLight
          position={[0, 3, 2]}
          angle={0.5}
          penumbra={0.6}
          intensity={2.5}
          color={0xfff4e3}
          distance={14}
          decay={1.5}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <SpotLight
          position={[2, 1, -1]}
          angle={0.6}
          penumbra={0.7}
          intensity={1.4}
          color={0xc95b2b}
          distance={8}
          decay={1.5}
        />
        <SpotLight
          position={[-2, 0.8, -1]}
          angle={0.6}
          penumbra={0.7}
          intensity={1.2}
          color={0xe5a93b}
          distance={8}
          decay={1.5}
        />
        <ContactShadows opacity={0.6} scale={10} blur={1} far={3.5} />
        <ReflectionPlane />
        <CeramicPlate />
        <FoodCenterpiece />
        <FloatingHerbs />
        <Steam />
        <FallingParticles />
        <DustParticles />
      </canvas>

      <div className="hero-overlay absolute inset-0 z-20 flex flex-col justify-between p-6 sm:p-10 pointer-events-none transition-opacity duration-700">
        <div className="flex flex-col justify-start h-full">
          <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.26em] text-[#e5a93b] font-semibold mt-auto">
            <span className="w-4 h-px bg-[#c95b2b]" />
            <span>Gorakhpur · Est. 2018 · Cinematic Dining</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.5rem] font-medium leading-[1.0] tracking-[-0.03em] text-white mt-6 mb-4 max-w-[700px] leading-tight">
            A Little <span className="text-[#e5a93b] italic font-normal">Kindness</span> Can Fill A Thousand Hearts.
          </h1>
          <p className="text-sm md:text-base text-[#c9b1a3]/85 leading-relaxed max-w-lg">
            Curved bamboo dining pods, Ruhani Rooftop evenings, and celebrations crafted with warmth at Rangrezza 3.0.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-8">
            <button
              onClick={handleClickReserve}
              className="relative overflow-hidden inline-flex items-center gap-2 bg-[#e5a93b] hover:bg-[#f6c56a] text-[#0b0a09] px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-[0_20px_40px_rgba(229,169,59,0.4)] transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve Your Table</span>
            </button>
            <a
              href="/menu"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <div className="w-1 h-[140px] bg-[#e5a93b]/60 rounded-full mx-auto" />
        <span className="mt-3 text-[10px] uppercase tracking-[0.3em] text-[#e5a93b]/70 font-semibold">Scroll</span>
      </div>
    </section>
  );
}
