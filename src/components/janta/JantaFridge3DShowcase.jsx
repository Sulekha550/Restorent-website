import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function JantaFridge3DShowcase() {
  const sectionRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const [doorOpen, setDoorOpen] = useState(true);
  const [webglOk, setWebglOk] = useState(true);
  const doorOpenRef = useRef(true);
  const scrollProgRef = useRef(0);

  useEffect(() => {
    doorOpenRef.current = doorOpen;
  }, [doorOpen]);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (prefersReduced || !canvasWrapRef.current) return undefined;

    const container = canvasWrapRef.current;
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
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0.4, 0.35, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xfff5e4, 0.9);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffe0b2, 1.4);
    keyLight.position.set(3, 5, 5);
    scene.add(keyLight);
    const interiorLight = new THREE.PointLight(0xffd27d, 1.8, 5);
    interiorLight.position.set(0, 0.6, 0.4);
    scene.add(interiorLight);

    // Fridge Group
    const fridgeGroup = new THREE.Group();
    scene.add(fridgeGroup);

    // Outer Cabinet
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1f5f4a,
      roughness: 0.35,
      metalness: 0.25,
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.1, 0.14), bodyMat);
    backWall.position.set(0, 0, -0.65);
    fridgeGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.1, 1.3), bodyMat);
    leftWall.position.set(-0.93, 0, 0);
    fridgeGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.1, 1.3), bodyMat);
    rightWall.position.set(0.93, 0, 0);
    fridgeGroup.add(rightWall);

    const topWall = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 1.3), bodyMat);
    topWall.position.set(0, 1.48, 0);
    fridgeGroup.add(topWall);

    const bottomWall = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 1.3), bodyMat);
    bottomWall.position.set(0, -1.48, 0);
    fridgeGroup.add(bottomWall);

    // Glass Shelves
    const shelfMat = new THREE.MeshStandardMaterial({
      color: 0xe6f4f1,
      transparent: true,
      opacity: 0.55,
      roughness: 0.1,
    });
    [-0.65, 0.05, 0.75].forEach((y) => {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.05, 1.1), shelfMat);
      shelf.position.set(0, y, -0.05);
      fridgeGroup.add(shelf);
    });

    // Animated Food Items inside fridge
    const foodItems = [];
    const foodColors = [0xe5a93b, 0xc95b2b, 0x4caf50, 0xf5c45e, 0xd97706];
    const foodPositions = [
      [-0.4, 0.92, 0.05],
      [0.35, 0.92, -0.1],
      [-0.35, 0.22, 0.1],
      [0.38, 0.22, -0.05],
      [0, -0.46, 0.05],
    ];
    foodPositions.forEach((pos, idx) => {
      const item = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.18, 0.24, 20),
        new THREE.MeshStandardMaterial({
          color: foodColors[idx % foodColors.length],
          roughness: 0.4,
        })
      );
      item.position.set(pos[0], pos[1], pos[2]);
      item.userData.baseY = pos[1];
      item.userData.phase = idx * 0.9;
      fridgeGroup.add(item);
      foodItems.push(item);
    });

    // Hinged Door
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-0.93, 0, 0.65);
    fridgeGroup.add(doorPivot);

    const doorMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.92, 3.04, 0.1),
      new THREE.MeshStandardMaterial({
        color: 0xf6efe4,
        roughness: 0.28,
        metalness: 0.15,
      })
    );
    doorMesh.position.set(0.93, 0, 0);
    doorPivot.add(doorMesh);

    const handleMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.75, 12),
      new THREE.MeshStandardMaterial({ color: 0xb84a24, metalness: 0.6, roughness: 0.25 })
    );
    handleMesh.position.set(1.75, 0.1, 0.09);
    doorPivot.add(handleMesh);

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: true,
      onUpdate: (self) => {
        scrollProgRef.current = self.progress;
      },
    });

    const updateSize = () => {
      if (!container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / Math.max(h, 1);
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
      const t = clock.getElapsedTime();
      const s = scrollProgRef.current;

      const targetDoorAngle = doorOpenRef.current ? -Math.PI * 0.58 : 0;
      doorPivot.rotation.y += (targetDoorAngle - doorPivot.rotation.y) * 0.08;

      fridgeGroup.rotation.y = -0.22 + s * 0.45 + Math.sin(t * 0.5) * 0.04;
      foodItems.forEach((item) => {
        item.position.y =
          item.userData.baseY + Math.sin(t * 1.8 + item.userData.phase) * 0.035;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
      ro.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#132A22] text-[#FFFDF9] py-14 md:py-20 border-y border-[#E5A93B]/25"
    >
      <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <span className="inline-block text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-semibold">
            Interactive 3D Community Fridge
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-medium leading-tight">
            Share Fresh Food.{' '}
            <span className="italic font-normal text-[#F5C45E]">Nourish Everyone.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E6DDD0] leading-relaxed">
            Anyone can place clean, fresh vegetarian meals inside Janta Fridge, and anyone
            in need can take a meal with dignity — 24/7, free of cost.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[
              { step: '01', label: 'Cook / Pack Fresh' },
              { step: '02', label: 'Place in Fridge' },
              { step: '03', label: 'Share with Dignity' },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E5A93B]/25 bg-[#1B3A2F]/80 p-3"
              >
                <p className="text-xs font-bold text-[#E5A93B]">{item.step}</p>
                <p className="mt-1 text-[11px] text-[#F6EFE4]">{item.label}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setDoorOpen((prev) => !prev)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E5A93B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#140E09] transition hover:bg-[#f0b94f] cursor-pointer"
          >
            {doorOpen ? 'Close Fridge Door' : 'Open Fridge Door'}
          </button>
        </div>

        <div className="lg:col-span-6">
          {webglOk ? (
            <div
              ref={canvasWrapRef}
              className="h-[340px] sm:h-[420px] w-full rounded-2xl border border-[#E5A93B]/25 bg-[radial-gradient(circle_at_center,rgba(229,169,59,0.18)_0%,rgba(19,42,34,0.9)_70%)]"
            />
          ) : (
            <div className="h-[340px] flex items-center justify-center rounded-2xl border border-[#E5A93B]/25 bg-[#1B3A2F] p-6 text-center">
              <p className="text-sm text-[#F6EFE4]">
                Janta Fridge — 24/7 Community Refrigerator for Fresh Vegetarian Meals
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
