import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createCardTexture(card) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 512, 340);
  grad.addColorStop(0, card.gradient[0]);
  grad.addColorStop(1, card.gradient[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 340);

  // Subtle dark UI overlay
  ctx.fillStyle = 'rgba(5, 5, 10, 0.42)';
  ctx.fillRect(24, 24, 464, 292);

  // Header dots
  ['#22D3EE', '#A855F7', '#F4F4F5'].forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(52 + idx * 18, 52, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Tag
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = '600 18px sans-serif';
  ctx.fillText(card.tag.toUpperCase(), 44, 220);

  // Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 32px sans-serif';
  ctx.fillText(card.title, 44, 265);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function NbkThreeStage({
  cards = [],
  scrollProgress = 0,
  paused = false,
  reducedMotion = false,
}) {
  const containerRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);
  const scrollRef = useRef(scrollProgress);
  const pausedRef = useRef(paused);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerRef.current.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return undefined;

    const container = containerRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglOk(false);
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0, 9.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const galleryGroup = new THREE.Group();
    scene.add(galleryGroup);

    const textures = [];
    const materials = [];
    const cardGeo = new THREE.PlaneGeometry(2.1, 1.38, 10, 6);
    const pos = cardGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      pos.setZ(i, -(x * x) * 0.045);
    }
    cardGeo.computeVertexNormals();

    const totalCards = Math.max(cards.length, 8);
    const radius = 5.6;
    for (let i = 0; i < totalCards; i++) {
      const card = cards[i % cards.length];
      const tex = createCardTexture(card);
      if (tex) textures.push(tex);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      });
      materials.push(mat);

      const angle = (i / totalCards) * Math.PI * 2;
      const rowY = ((i % 3) - 1) * 1.45;
      const mesh = new THREE.Mesh(cardGeo, mat);
      mesh.position.set(Math.sin(angle) * radius, rowY, Math.cos(angle) * radius - 1.5);
      mesh.rotation.y = angle;
      galleryGroup.add(mesh);
    }

    // Luminous cyan & violet black-hole-like rings
    const ringGeo1 = new THREE.TorusGeometry(3.4, 0.02, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#22D3EE'),
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    scene.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(4.1, 0.018, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#A855F7'),
      transparent: true,
      opacity: 0.38,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.34;
    scene.add(ring2);

    // Capped particle field
    const particleCount = 320;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 22;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color('#67E8F9'),
      size: 0.055,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const updateSize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.fov = w < 640 ? 58 : 48;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = pausedRef.current ? 0 : clock.getElapsedTime();
      const s = scrollRef.current;

      const targetRotY = t * 0.08 + s * 2.2 + pointerRef.current.x * 0.22;
      const targetRotX = pointerRef.current.y * 0.12 - s * 0.3;

      galleryGroup.rotation.y += (targetRotY - galleryGroup.rotation.y) * 0.06;
      galleryGroup.rotation.x += (targetRotX - galleryGroup.rotation.x) * 0.06;
      camera.position.z += (9.5 - s * 3.2 - camera.position.z) * 0.06;

      ring1.rotation.z = t * 0.15 + s * 1.4;
      ring2.rotation.z = -t * 0.12 - s * 1.1;
      particles.rotation.y = t * 0.02 + s * 0.4;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      cardGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      particleGeo.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      particleMat.dispose();
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [cards, reducedMotion]);

  if (reducedMotion || !webglOk) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-30"
      >
        <div className="mx-auto mt-24 grid max-w-6xl grid-cols-2 gap-4 px-6 sm:grid-cols-4">
          {cards.slice(0, 8).map((card) => (
            <div
              key={card.id}
              className="aspect-[16/10] rounded-xl border border-cyan-400/25 p-3"
              style={{
                background: `linear-gradient(135deg, ${card.gradient[0]}44, ${card.gradient[1]}44)`,
              }}
            >
              <span className="text-[10px] uppercase tracking-widest text-cyan-300">
                {card.tag}
              </span>
              <p className="mt-1 text-xs font-semibold text-white">{card.title}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
