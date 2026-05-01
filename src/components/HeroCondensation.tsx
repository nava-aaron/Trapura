"use client";

import { useEffect, useRef } from "react";

interface Droplet {
  x: number;
  y: number;
  r: number;           // radius of the round bead at the bottom
  speed: number;       // px per frame
  trail: { x: number; y: number }[];  // path history
  trailLen: number;
  wobblePhase: number;
  wobbleAmp: number;
  wobbleSpeed: number;
  opacity: number;
  active: boolean;
  pauseFor: number;    // frames to pause (droplet "sticks" before sliding)
}

interface StaticBead {
  x: number;
  y: number;
  r: number;
  opacity: number;
  // subtle highlight offset
  hlX: number;
  hlY: number;
}

export default function HeroCondensation({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
      // Re-seed static beads on resize
      seedBeads();
    };

    // ── Static condensation beads scattered all over the panel ──────────────
    const NUM_BEADS = 120;
    let beads: StaticBead[] = [];

    const seedBeads = () => {
      beads = Array.from({ length: NUM_BEADS }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.5 + Math.random() * 5,
        opacity: 0.12 + Math.random() * 0.35,
        hlX: -0.3 + Math.random() * 0.15,
        hlY: -0.35 + Math.random() * 0.1,
      }));
    };

    // ── Running droplets ─────────────────────────────────────────────────────
    const MAX_DROPS = 10;
    let drops: Droplet[] = [];
    let tick = 0;

    const spawnDrop = (): Droplet => ({
      x: 30 + Math.random() * (W - 60),
      y: -20,
      r: 3.5 + Math.random() * 5,
      speed: 0.3 + Math.random() * 0.7,
      trail: [],
      trailLen: 40 + Math.floor(Math.random() * 40),
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleAmp: 0.3 + Math.random() * 0.6,
      wobbleSpeed: 0.025 + Math.random() * 0.03,
      opacity: 0.3 + Math.random() * 0.35,
      active: true,
      pauseFor: Math.floor(Math.random() * 60),
    });

    // ── Draw helpers ─────────────────────────────────────────────────────────
    const drawBead = (b: StaticBead) => {
      // body — radial gradient for that "water droplet on glass" sphere look
      const grd = ctx.createRadialGradient(
        b.x + b.r * b.hlX, b.y + b.r * b.hlY, b.r * 0.05,
        b.x, b.y, b.r
      );
      grd.addColorStop(0,   `rgba(255,255,255,${b.opacity * 0.9})`);
      grd.addColorStop(0.4, `rgba(210,240,255,${b.opacity * 0.55})`);
      grd.addColorStop(0.8, `rgba(160,210,240,${b.opacity * 0.25})`);
      grd.addColorStop(1,   `rgba(100,170,220,${b.opacity * 0.08})`);
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    };

    const drawDrop = (d: Droplet) => {
      if (d.trail.length < 2) return;

      // ── thin trail (water streak running down the glass) ──
      ctx.beginPath();
      ctx.moveTo(d.trail[0].x, d.trail[0].y);
      for (let i = 1; i < d.trail.length; i++) {
        ctx.lineTo(d.trail[i].x, d.trail[i].y);
      }
      ctx.strokeStyle = `rgba(200,235,255,${d.opacity * 0.28})`;
      ctx.lineWidth = d.r * 0.55;
      ctx.lineCap = "round";
      ctx.stroke();

      // ── round bead at the leading edge ──
      const head = d.trail[d.trail.length - 1];
      const grd = ctx.createRadialGradient(
        head.x - d.r * 0.3, head.y - d.r * 0.3, d.r * 0.05,
        head.x, head.y, d.r
      );
      grd.addColorStop(0,   `rgba(255,255,255,${d.opacity * 0.95})`);
      grd.addColorStop(0.4, `rgba(210,240,255,${d.opacity * 0.6})`);
      grd.addColorStop(0.8, `rgba(160,215,245,${d.opacity * 0.3})`);
      grd.addColorStop(1,   `rgba(100,170,220,${d.opacity * 0.05})`);
      ctx.beginPath();
      ctx.arc(head.x, head.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    };

    // ── Main loop ─────────────────────────────────────────────────────────────
    const loop = () => {
      frameRef.current = requestAnimationFrame(loop);
      ctx.clearRect(0, 0, W, H);
      tick++;

      // draw static condensation beads — always visible
      for (const b of beads) drawBead(b);

      // spawn new running drops on a staggered schedule
      if (drops.length < MAX_DROPS && tick % 90 === 0) {
        drops.push(spawnDrop());
      }

      // update + draw running drops
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];

        if (d.pauseFor > 0) {
          d.pauseFor--;
          // even while paused, draw it so it's visible as a hanging bead
          if (d.trail.length > 0) drawDrop(d);
          continue;
        }

        // move
        d.wobblePhase += d.wobbleSpeed;
        const newX = d.x + Math.sin(d.wobblePhase) * d.wobbleAmp;
        const newY = (d.trail.length > 0 ? d.trail[d.trail.length - 1].y : d.y) + d.speed;
        d.trail.push({ x: newX, y: newY });

        // keep trail capped
        if (d.trail.length > d.trailLen) d.trail.shift();

        drawDrop(d);

        // occasionally pause mid-fall (droplet "sticks" then continues)
        if (Math.random() < 0.004) d.pauseFor = 20 + Math.floor(Math.random() * 40);

        // remove when off screen
        if (newY > H + d.r + 10) drops.splice(i, 1);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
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
