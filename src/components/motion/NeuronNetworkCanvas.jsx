import React, { useEffect, useRef } from 'react';

/**
 * NeuronNetworkCanvas
 * A living neural-network backdrop: drifting soma nodes, synapse links that
 * connect nearby neurons, and bright action-potential pulses that fire along
 * the synapses. Warm ember/gold palette tuned for the gallery hero.
 *
 * Fires an intro burst on mount so it reads as "alive" on page load / reload.
 */
export default function NeuronNetworkCanvas({
  density = 0.00009,
  maxNodes = 90,
  linkDistance = 150,
  palette = ['#E5A93B', '#C95B2B', '#F6C56A'],
  glow = true,
  nodeOpacity = 0.85,
  linkOpacity = 0.22,
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let pulses = [];
    let introFired = false;

    const rand = (min, max) => min + Math.random() * (max - min);

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(maxNodes, Math.max(28, Math.floor(width * height * density)));
      nodes = Array.from({ length: target }).map(() => ({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-0.28, 0.28),
        vy: rand(-0.28, 0.28),
        r: rand(1.4, 3.4),
        phase: rand(0, Math.PI * 2),
        firing: 0,
      }));
      pulses = [];
      introFired = false;
    };

    const spawnPulse = (from, to) => {
      pulses.push({ from, to, t: 0, speed: rand(0.02, 0.045), color: palette[(Math.random() * palette.length) | 0] });
    };

    const fireIntro = () => {
      // Trigger a wave of firing across the network once on load.
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (Math.random() < 0.5) {
          n.firing = 1;
          // connect to a couple of nearest neighbours
          const near = nodes
            .map((m, j) => ({ m, j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
            .filter((o) => o.j !== i)
            .sort((a, b) => a.d - b.d)
            .slice(0, 2);
          near.forEach((o) => spawnPulse(n, o.m));
        }
      }
      introFired = true;
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      if (!introFired) fireIntro();

      // move nodes
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.phase += 0.03;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        if (n.firing > 0) n.firing *= 0.94;
      }

      // draw synapses
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * linkOpacity;
            const glowAmt = glow ? Math.max(a.firing, b.firing) : 0;
            ctx.strokeStyle = `rgba(229, 169, 59, ${alpha + glowAmt * 0.35})`;
            ctx.lineWidth = 0.6 + glowAmt * 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // occasional spontaneous firing
            if (!prefersReduced && Math.random() < 0.0006 && pulses.length < 60) {
              spawnPulse(Math.random() < 0.5 ? a : b, Math.random() < 0.5 ? b : a);
            }
          }
        }
      }

      // draw pulses travelling along synapses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;
        if (p.t >= 1) {
          p.to.firing = 1;
          pulses.splice(i, 1);
          continue;
        }
        const x = p.from.x + (p.to.x - p.from.x) * p.t;
        const y = p.from.y + (p.to.y - p.from.y) * p.t;
        if (glow) {
          const grad = ctx.createRadialGradient(x, y, 0, x, y, 7);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, 'rgba(229,169,59,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = nodeOpacity;
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // draw neuron somas
      for (const n of nodes) {
        const pulse = 1 + Math.sin(n.phase) * 0.18 + (glow ? n.firing * 0.9 : 0);
        const r = n.r * pulse;
        if (glow) {
          const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4);
          halo.addColorStop(0, `rgba(246, 197, 106, ${0.9})`);
          halo.addColorStop(0.5, `rgba(201, 91, 43, ${0.35 + n.firing * 0.4})`);
          halo.addColorStop(1, 'rgba(201,91,43,0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(255, 240, 214, ${nodeOpacity})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(step);
    };

    resize();
    rafRef.current = requestAnimationFrame(step);

    const onResize = () => resize();
    window.addEventListener('resize', onResize);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, [density, maxNodes, linkDistance, palette, glow, nodeOpacity, linkOpacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}