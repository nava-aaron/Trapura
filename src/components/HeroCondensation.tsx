"use client";

import { useEffect, useRef } from "react";

interface Drop {
  x: number;
  y: number;
  r: number;          // radius
  speed: number;
  opacity: number;
  trail: number;      // trail length multiplier
  wobble: number;
  wobbleSpeed: number
  wobbleOffset: number;
  active: boolean;
}

interface Bead {
  x: number;
  y: number;
  r: number;
  opacity: number;
  life: number;       // 0–1 lifespan progress
  growRate: number;
}

interface Props {
  /** 0 = fully condensed (max blur/drops), 1 = fully clear (no drops) */
  clarity: number;
  className?: string;
}

export default function HeroCondensation({ clarity, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clarityRef = useRef(clarity);
  const frameRef = useRef<number>(0);

  // Keep clarity ref in sync without restarting the animation loop
  useEffect(() => {
    clarityRef.current = clarity;
  }, [clarity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;

    // ---------- resize ----------
    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // ---------- state ----------
    const MAX_DROPS = 18;
    const MAX_BEADS = 60;
    const drops: Drop[] = [];
    const beads: Bead[] = [];

    const randomBead = (): Bead => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1 + Math.random() * 5,
      opacity: 0.15 + Math.random() * 0.45,
      life: Math.random(),
      growRate: 0.0008 + Math.random() * 0.0015,
    });

    const randomDrop = (): Drop => ({
      x: Math.random() * W,
      y: -20,
      r: 3 + Math.random() * 6,
      speed: 0.4 + Math.random() * 1.2,
      opacity: 0.25 + Math.random() * 0.5,
      trail: 0.4 + Math.random() * 0.8,
      wobble: 0,
      wobbleSpeed: 0.02 + Math.random() * 0.04,
      wobbleOffset: Math.random() * Math.PI * 2,
      active: true,
    });

    // Seed initial beads
    for (let i = 0; i < MAX_BEADS; i++) beads.push(randomBead());

    let tick = 0;

    // ---------- draw helpers ----------
    const drawBead = (b: Bead, alpha: number) => {
      const grd = ctx.createRadialGradient(
        b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.05,
        b.x, b.y, b.r
      );
      grd.addColorStop(0, `rgba(220,240,255,${b.opacity * alpha})`);
      grd.addColorStop(0.6, `rgba(180,220,255,${b.opacity * 0.6 * alpha})`);
      grd.addColorStop(1, `rgba(140,200,255,${0.05 * alpha})`);
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    };

    const drawDrop = (d: Drop, alpha: number) => {
      // teardrop trail
      ctx.beginPath();
      ctx.moveTo(d.x, d.y - d.r * d.trail * 3);
      ctx.quadraticCurveTo(
        d.x + d.r * 0.5, d.y - d.r * d.trail,
        d.x, d.y
      );
      ctx.quadraticCurveTo(
        d.x - d.r * 0.5, d.y - d.r * d.trail,
        d.x, d.y - d.r * d.trail * 3
      );
      const trailGrd = ctx.createLinearGradient(d.x, d.y - d.r * d.trail * 3, d.x, d.y);
      trailGrd.addColorStop(0, `rgba(180,230,255,0)`);
      trailGrd.addColorStop(1, `rgba(200,235,255,${d.opacity * 0.4 * alpha})`);
      ctx.fillStyle = trailGrd;
      ctx.fill();

      // main droplet body
      const grd = ctx.createRadialGradient(
        d.x - d.r * 0.3, d.y - d.r * 0.3, d.r * 0.1,
        d.x, d.y, d.r
      );
      grd.addColorStop(0, `rgba(230,248,255,${d.opacity * alpha})`);
      grd.addColorStop(0.5, `rgba(180,225,255,${d.opacity * 0.75 * alpha})`);
      grd.addColorStop(1, `rgba(140,200,255,${0.1 * alpha})`);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    };

    // ---------- loop ----------
    const loop = () => {
      frameRef.current = requestAnimationFrame(loop);
      ctx.clearRect(0, 0, W, H);

      tick++;
      // clarity 0 = max drops, clarity 1 = none
      const presence = Math.max(0, 1 - clarityRef.current);
      // drops only present when clarity < 0.85
      const dropPresence = Math.max(0, (0.85 - clarityRef.current) / 0.85);

      // ---- update / spawn beads ----
      for (const b of beads) {
        b.life += b.growRate;
        if (b.life > 1) {
          // respawn
          Object.assign(b, randomBead());
          b.life = 0;
        }
        drawBead(b, presence * Math.sin(b.life * Math.PI));
      }

      // ---- update / spawn drops ----
      if (dropPresence > 0) {
        // spawn new drops occasionally
        if (drops.length < MAX_DROPS && tick % Math.floor(18 / (dropPresence + 0.1)) === 0) {
          drops.push(randomDrop());
        }

        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          d.y += d.speed;
          d.wobble += d.wobbleSpeed;
          d.x += Math.sin(d.wobble + d.wobbleOffset) * 0.4;

          drawDrop(d, dropPresence);

          if (d.y > H + 20) drops.splice(i, 1);
        }
      } else {
        drops.length = 0;
      }
    };

    loop();

    return () => {
      cancelAnimationFrame(frameRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
