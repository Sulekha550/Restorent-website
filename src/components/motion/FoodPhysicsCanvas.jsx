import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const HERO_FOOD_OBJECTS = [
  { id: 'biryani', src: '/images/dish-biryani.jpg', label: 'Dum Biryani', size: 185, mobileSize: 115 },
  { id: 'tandoor', src: '/images/dish-tandoor.jpg', label: 'Tandoori Paneer', size: 170, mobileSize: 105 },
  { id: 'makhani', src: '/images/dish-butter-chicken.jpg', label: 'Murgh Makhani', size: 180, mobileSize: 110 },
  { id: 'jalebi', src: '/images/dish-jalebi.jpg', label: 'Kesari Jalebi', size: 155, mobileSize: 96 },
  { id: 'pizza', src: '/images/rangrezza-pizza-real.jpg', label: 'Tandoori Pizza', size: 168, mobileSize: 104 },
  { id: 'kebab', src: '/images/rangrezza-kebab-real.jpg', label: 'Seekh Kebabs', size: 162, mobileSize: 100 },
  { id: 'sizzler', src: '/images/rangrezza-sizzler-real.jpg', label: 'Sizzler Platter', size: 176, mobileSize: 108 },
  { id: 'mocktail', src: '/images/gal-mocktails.jpg', label: 'Craft Mocktails', size: 148, mobileSize: 92 },
  { id: 'rolls', src: '/images/rangrezza-rolls-real.jpg', label: 'Kathi Rolls', size: 158, mobileSize: 98 },
  { id: 'crispy', src: '/images/rangrezza-crispy-real.jpg', label: 'Crispy Wok', size: 164, mobileSize: 102 },
  { id: 'pasta', src: '/images/gal-pasta.jpg', label: 'Artisanal Pasta', size: 152, mobileSize: 94 },
];

/**
 * Physics-driven floating & colliding food medallions powered by requestAnimationFrame + GSAP.
 * Modes:
 *  - 'falling': Slide 1 - top-to-bottom falling with gravity, rotation, bottom bounce, and horizontal drift
 *  - 'collision': Slide 2 - independent 2D movement with elastic object-to-object collisions
 *  - 'explosion': Slide 3 - radial food burst from center with spin & boundary/object bounce
 *  - 'showcase': Slide 4 - staggered GSAP entrance into gentle floating orbital collisions
 */
export default function FoodPhysicsCanvas({
  mode = 'falling',
  burstSignal = 0,
  clickPoint = null,
  cardStyle = 'square',
}) {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const bodiesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const rafRef = useRef(null);
  const phaseRef = useRef('center');

  // Initialize physics bodies & GSAP entrance whenever mode changes
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const activeCount = isMobile ? 5 : 8;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const bodies = HERO_FOOD_OBJECTS.slice(0, activeCount).map((obj, idx) => {
      const renderedWidth = itemRefs.current[idx]?.offsetWidth;
      const diameter = renderedWidth || (isMobile ? obj.mobileSize : obj.size);
      const radius = diameter / 2;

      // Distribute across screen edges & open areas
      let x = ((idx + 0.5) / activeCount) * (width - diameter) + (Math.random() - 0.5) * 60;
      x = Math.max(radius + 12, Math.min(width - radius - 12, x));
      let y = Math.random() * (height * 0.72) + radius + 40;
      let vx = (Math.random() - 0.5) * (isMobile ? 1.4 : 2.1);
      let vy = (Math.random() - 0.5) * (isMobile ? 1.4 : 2.0);

      if (mode === 'unified') {
        // Always start gathered in the center first, then burst into floating/colliding animation
        const angle = (idx / activeCount) * Math.PI * 2;
        x = width * 0.5 + Math.cos(angle) * 14;
        y = height * 0.5 + Math.sin(angle) * 14;
        vx = 0;
        vy = 0;
      } else if (mode === 'falling') {
        y = -radius - Math.random() * (height * 0.65);
        vx = (Math.random() - 0.5) * 1.6;
        vy = 1.2 + Math.random() * 1.8;
      } else if (mode === 'explosion') {
        x = width * 0.5 + (Math.random() - 0.5) * 40;
        y = height * 0.48 + (Math.random() - 0.5) * 40;
        const angle = (idx / activeCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const speed = 3.2 + Math.random() * 2.8;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      } else if (mode === 'showcase') {
        const angle = (idx / activeCount) * Math.PI * 2;
        const rx = width * (isMobile ? 0.36 : 0.38);
        const ry = height * 0.34;
        x = width * 0.5 + Math.cos(angle) * rx;
        y = height * 0.5 + Math.sin(angle) * ry;
        vx = Math.cos(angle + Math.PI / 2) * 0.75;
        vy = Math.sin(angle + Math.PI / 2) * 0.75;
      }

      return {
        x,
        y,
        vx,
        vy,
        radius,
        mass: radius * radius,
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * (mode === 'explosion' ? 2.4 : 1.1),
        scale: 1,
        depth: 0.4 + (idx % 3) * 0.35,
      };
    });

    bodiesRef.current = bodies;
    phaseRef.current = mode === 'unified' ? 'center' : 'active';

    const launchOutward = () => {
      phaseRef.current = 'active';
      bodiesRef.current.forEach((b, idx) => {
        const angle = (idx / activeCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const speed = 2.4 + Math.random() * 1.6;
        b.vx = Math.cos(angle) * speed;
        b.vy = Math.sin(angle) * speed;
      });
    };

    const launchTimer =
      mode === 'unified'
        ? setTimeout(launchOutward, 450)
        : null;

    // Periodically gather back to center and burst outward so the stage stays continuously alive
    const cycleInterval =
      mode === 'unified'
        ? setInterval(() => {
            phaseRef.current = 'center';
            bodiesRef.current.forEach((b) => {
              b.vx = 0;
              b.vy = 0;
            });
            setTimeout(launchOutward, 650);
          }, 9000)
        : null;

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (idx >= activeCount) {
          el.style.display = 'none';
          return;
        }
        el.style.display = '';
        gsap.fromTo(
          el,
          { opacity: 0, scale: mode === 'explosion' ? 0.25 : 0.6 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.75,
            delay: idx * 0.055,
            ease: 'back.out(1.5)',
          }
        );
      });
    }, containerRef);

    if (prefersReduced) {
      bodies.forEach((b, i) => {
        const el = itemRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${b.x - b.radius}px, ${b.y - b.radius}px, 0) rotate(${b.rot}deg)`;
        }
      });
      return () => ctx.revert();
    }

    const step = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const list = bodiesRef.current;

      // Smooth mouse parallax interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      for (let i = 0; i < list.length; i++) {
        const b = list[i];

        if (phaseRef.current === 'center') {
          // Gentle center breathing & rotation before bursting outward
          const cx = w * 0.5;
          const cy = h * 0.5;
          b.x += (cx - b.x) * 0.12;
          b.y += (cy - b.y) * 0.12;
          b.rot += b.vRot * 0.6;
          continue;
        }

        if (mode === 'falling') {
          b.vy += 0.035; // gentle gravity
          b.vy = Math.min(b.vy, 4.0);
        } else if (mode === 'explosion') {
          // Slight damping so burst settles into lively floating collisions
          b.vx *= 0.996;
          b.vy *= 0.996;
          if (Math.hypot(b.vx, b.vy) < 0.9) {
            b.vx += (Math.random() - 0.5) * 0.25;
            b.vy += (Math.random() - 0.5) * 0.25;
          }
        }

        b.x += b.vx;
        b.y += b.vy;
        b.rot += b.vRot;

        // Horizontal wall bounce
        if (b.x - b.radius < 8) {
          b.x = b.radius + 8;
          b.vx = Math.abs(b.vx) * 0.92;
        } else if (b.x + b.radius > w - 8) {
          b.x = w - b.radius - 8;
          b.vx = -Math.abs(b.vx) * 0.92;
        }

        // Vertical wall / floor bounce
        if (mode === 'falling') {
          if (b.y + b.radius > h - 12) {
            b.y = h - b.radius - 12;
            b.vy = -Math.abs(b.vy) * 0.72;
            if (Math.abs(b.vy) < 0.85) {
              b.y = -b.radius - Math.random() * 120;
              b.x = b.radius + Math.random() * (w - b.radius * 2);
              b.vy = 1.4 + Math.random() * 1.5;
            }
          }
        } else {
          if (b.y - b.radius < 12) {
            b.y = b.radius + 12;
            b.vy = Math.abs(b.vy) * 0.92;
          } else if (b.y + b.radius > h - 14) {
            b.y = h - b.radius - 14;
            b.vy = -Math.abs(b.vy) * 0.92;
          }
        }
      }

      // Elastic Circle-Circle Collision Detection & Resolution (only in active phase)
      if (phaseRef.current === 'active') {
        for (let i = 0; i < list.length; i++) {
          for (let j = i + 1; j < list.length; j++) {
            const a = list[i];
            const b = list[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy);
            const minDist = a.radius + b.radius + 6;

            if (dist > 0 && dist < minDist) {
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = (minDist - dist) * 0.5;

              // Separate overlapping bodies
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;

              // Relative velocity along normal
              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;

              if (velAlongNormal < 0) {
                const restitution = 0.92;
                const impulse = (-(1 + restitution) * velAlongNormal) / (1 / a.mass + 1 / b.mass);
                const ix = impulse * nx;
                const iy = impulse * ny;

                a.vx -= ix / a.mass;
                a.vy -= iy / a.mass;
                b.vx += ix / b.mass;
                b.vy += iy / b.mass;

                // Spin kick on collision
                a.vRot = Math.max(-2.5, Math.min(2.5, a.vRot - velAlongNormal * 0.08));
                b.vRot = Math.max(-2.5, Math.min(2.5, b.vRot + velAlongNormal * 0.08));
              }
            }
          }
        }
      }

      // Apply GPU-accelerated transforms
      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        const el = itemRefs.current[i];
        if (!el) continue;
        const px = mouseRef.current.x * b.depth;
        const py = mouseRef.current.y * b.depth;
        el.style.transform = `translate3d(${b.x - b.radius + px}px, ${b.y - b.radius + py}px, 0) rotate(${b.rot}deg)`;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    // Trigger center-gather -> burst when the stage scrolls into view
    let hasTriggeredView = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasTriggeredView && mode === 'unified') {
          hasTriggeredView = true;
          phaseRef.current = 'center';
          bodiesRef.current.forEach((b) => {
            b.vx = 0;
            b.vy = 0;
          });
          setTimeout(launchOutward, 750);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(container);

    return () => {
      observer.disconnect();
      if (launchTimer) clearTimeout(launchTimer);
      if (cycleInterval) clearInterval(cycleInterval);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ctx.revert();
    };
  }, [mode]);

  // Mouse parallax listener
  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 28;
      mouseRef.current.targetY = (e.clientY / window.innerHeight - 0.5) * 22;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Mouse click: gather in center first, then burst outward into collision animation
  useEffect(() => {
    if (!burstSignal || !containerRef.current) return;
    const container = containerRef.current;
    const cx = container.clientWidth * 0.5;
    const cy = container.clientHeight * 0.5;

    phaseRef.current = 'center';
    bodiesRef.current.forEach((b, idx) => {
      b.vx = 0;
      b.vy = 0;
      const el = itemRefs.current[idx];
      if (el) {
        gsap.fromTo(
          el,
          { scale: 1.15 },
          { scale: 1, duration: 0.45, ease: 'power2.out' }
        );
      }
    });

    const reboundTimer = setTimeout(() => {
      phaseRef.current = 'active';
      const count = bodiesRef.current.length || 1;
      bodiesRef.current.forEach((b, idx) => {
        const angle = (idx / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
        const speed = 2.6 + Math.random() * 1.6;
        b.vx = Math.cos(angle) * speed;
        b.vy = Math.sin(angle) * speed;
      });
    }, 550);

    return () => clearTimeout(reboundTimer);
  }, [burstSignal, clickPoint]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-10"
    >
      {HERO_FOOD_OBJECTS.map((obj, idx) => (
        <div
          key={obj.id}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          style={{
            width: `clamp(${obj.mobileSize}px, 13vw, ${obj.size}px)`,
            height: `clamp(${obj.mobileSize}px, 13vw, ${obj.size}px)`,
          }}
          className={
            cardStyle === 'glass'
              ? 'absolute top-0 left-0 rounded-3xl p-1.5 bg-white/30 backdrop-blur-md shadow-[0_14px_34px_rgba(201,91,43,0.18)] border border-[#C95B2B]/35 will-change-transform'
              : 'absolute top-0 left-0 rounded-2xl p-1 bg-white/90 shadow-[0_12px_30px_rgba(35,24,18,0.18)] border-2 border-[#EEDCC8] will-change-transform'
          }
        >
          <img
            src={obj.src}
            alt=""
            className={
              cardStyle === 'glass'
                ? 'w-full h-full object-cover rounded-2xl img-vibrant'
                : 'w-full h-full object-cover rounded-xl img-vibrant'
            }
            loading="eager"
          />
        </div>
      ))}
    </div>
  );
}
