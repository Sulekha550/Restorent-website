import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const DEFAULT_DOME_IMAGES = [
  '/images/ambience-rooftop.jpg',
  '/images/banquet-ceiling.jpg',
  '/images/banquet-entrance.jpg',
  '/images/banquet-seating.jpg',
  '/images/banquet-stage.jpg',
  '/images/bright-feast.jpg',
  '/images/bright-hero.jpg',
  '/images/bright-rooftop.jpg',
  '/images/chef-special.jpg',
  '/images/dish-biryani.jpg',
  '/images/dish-butter-chicken.jpg',
  '/images/dish-jalebi.jpg',
  '/images/dish-tandoor.jpg',
  '/images/event-anniversary.jpg',
  '/images/event-baraat.jpg',
  '/images/event-birthday.jpg',
  '/images/event-corporate.jpg',
  '/images/about-chef.jpg',
  '/images/gal-interiors-4.jpg',
];

function createRoundedAlphaTexture(size = 256, radius = 32) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(size - radius, 0);
  ctx.quadraticCurveTo(size, 0, size, radius);
  ctx.lineTo(size, size - radius);
  ctx.quadraticCurveTo(size, size, size - radius, size);
  ctx.lineTo(radius, size);
  ctx.quadraticCurveTo(0, size, 0, size - radius);
  ctx.lineTo(0, radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.closePath();
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function HeroDomeGallery({
  images = DEFAULT_DOME_IMAGES,
  scrollProgress,
  pointerX,
  pointerY,
  reducedMotion = false,
  className = '',
}) {
  const containerRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const scrollValRef = useRef(0);
  const ptrRef = useRef({ x: 0, y: 0 });

  const tileImages = useMemo(() => {
    const list = images.length ? images : DEFAULT_DOME_IMAGES;
    return Array.from({ length: 24 }, (_, idx) => list[idx % list.length]);
  }, [images]);

  useEffect(() => {
    if (!scrollProgress || typeof scrollProgress.on !== 'function') return undefined;
    return scrollProgress.on('change', (v) => {
      scrollValRef.current = v;
    });
  }, [scrollProgress]);

  useEffect(() => {
    if (!pointerX || typeof pointerX.on !== 'function') return undefined;
    return pointerX.on('change', (v) => {
      ptrRef.current.x = v;
    });
  }, [pointerX]);

  useEffect(() => {
    if (!pointerY || typeof pointerY.on !== 'function') return undefined;
    return pointerY.on('change', (v) => {
      ptrRef.current.y = v;
    });
  }, [pointerY]);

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
      setWebglSupported(false);
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
    camera.position.set(0, 0.25, 8.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const domeGroup = new THREE.Group();
    domeGroup.rotation.x = 0.14;
    scene.add(domeGroup);

    const alphaMap = createRoundedAlphaTexture(256, 30);
    const loader = new THREE.TextureLoader();
    const loadedTextures = [];
    const materials = [];
    const geometries = [];

    const rows = 3;
    const cols = 8;
    const radius = 5.4;
    const tileWidth = 1.55;
    const tileHeight = 1.05;
    const arcSpan = Math.PI * 1.15;

    const sharedGeo = new THREE.PlaneGeometry(tileWidth, tileHeight, 12, 8);
    // Subtle cylindrical curvature on each tile
    const pos = sharedGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const zCurve = -(x * x) * 0.055;
      pos.setZ(i, zCurve);
    }
    sharedGeo.computeVertexNormals();
    geometries.push(sharedGeo);

    for (let r = 0; r < rows; r++) {
      const rowOffset = (r - (rows - 1) / 2) * 1.38;
      const rowTilt = (r - (rows - 1) / 2) * -0.14;
      const stagger = r % 2 === 1 ? 0.5 : 0;

      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const t = (c + stagger) / (cols - 1);
        const angle = (t - 0.5) * arcSpan;

        const mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color('#e8dcc8'),
          transparent: true,
          opacity: 0.52,
          alphaMap: alphaMap || null,
          side: THREE.DoubleSide,
        });
        materials.push(mat);

        const tex = loader.load(tileImages[idx % tileImages.length], (loaded) => {
          loaded.colorSpace = THREE.SRGBColorSpace;
          mat.map = loaded;
          mat.needsUpdate = true;
        });
        loadedTextures.push(tex);

        const mesh = new THREE.Mesh(sharedGeo, mat);
        mesh.position.set(
          Math.sin(angle) * radius,
          rowOffset,
          Math.cos(angle) * radius - radius * 0.55
        );
        mesh.rotation.y = angle;
        mesh.rotation.x = rowTilt;
        domeGroup.add(mesh);
      }
    }

    const updateSize = () => {
      if (!container) return;
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      camera.aspect = width / Math.max(height, 1);
      camera.fov = width < 640 ? 54 : 44;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      const scroll = scrollValRef.current;
      const targetRotY =
        elapsed * 0.045 + scroll * 0.65 + ptrRef.current.x * 0.28;
      const targetRotX = 0.14 - scroll * 0.18 + ptrRef.current.y * 0.14;

      domeGroup.rotation.y += (targetRotY - domeGroup.rotation.y) * 0.06;
      domeGroup.rotation.x += (targetRotX - domeGroup.rotation.x) * 0.06;
      camera.position.z += (8.6 - scroll * 1.4 - camera.position.z) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      loadedTextures.forEach((t) => t.dispose());
      if (alphaMap) alphaMap.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, tileImages]);

  if (reducedMotion || !webglSupported) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden opacity-35 ${className}`}
      >
        <div
          className="mx-auto mt-16 grid max-w-6xl grid-cols-3 gap-3 px-6 sm:grid-cols-4 md:grid-cols-6"
          style={{
            transform: 'perspective(900px) rotateX(12deg) scale(1.06)',
          }}
        >
          {tileImages.slice(0, 12).map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E5A93B]/25 bg-[#1B120C]"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover grayscale contrast-110 opacity-75"
              />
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
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
