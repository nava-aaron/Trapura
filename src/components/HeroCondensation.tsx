"use client";

import { useEffect, useRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface StaticBead {
  x: number;
  y: number;
  r: number;
  rotation: number;    // tilt of the highlight
}

interface RunningDrop {
  x: number;
  y: number;
  r: number;           // head radius
  speed: number;
  trail: { x: number; y: number; r: number }[];
  trailMax: number;
  wobblePhase: number;
  wobbleAmp: number;
  wobbleSpeed: number;
  pauseLeft: number;
}

// ─── Draw one hyper-realistic glass droplet at (cx, cy) with radius r ─────────
function drawGlassDrop(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, stretch = 1) {
  const rx = r;
  const ry = r * stretch;

  ctx.save();
  ctx.translate(cx, cy);

  // 1. Drop body — mostly transparent, slight blue tint (water color)
  const bodyGrd = ctx.createRadialGradient(0, ry * 0.1, r * 0.05, 0, 0, Math.max(rx, ry));
  bodyGrd.addColorStop(0,   "rgba(200,235,255,0.18)");
  bodyGrd.addColorStop(0.55,"rgba(170,220,250,0.10)");
  bodyGrd.addColorStop(0.85,"rgba(140,205,240,0.06)");
  bodyGrd.addColorStop(1,   "rgba(100,180,225,0.02)");

  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = bodyGrd;
  ctx.fill();

  // 2. Rim shadow — darkens the bottom-right edge (gives the 3-D curved glass look)
  const rimGrd = ctx.createRadialGradient(rx * 0.2, ry * 0.2, Math.max(rx,ry) * 0.6, rx * 0.05, ry * 0.05, Math.max(rx,ry) * 1.05);
  rimGrd.addColorStop(0,   "rgba(0,0,0,0)");
  rimGrd.addColorStop(0.75,"rgba(0,0,0,0)");
  rimGrd.addColorStop(0.88,"rgba(20,50,80,0.22)");
  rimGrd.addColorStop(1,   "rgba(10,30,60,0.36)");

  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = rimGrd;
  ctx.fill();

  // 3. Inner caustic bright patch — simulates the refracted light beam
  //    Positioned slightly below-center (water magnifies what's behind)
  const causticGrd = ctx.createRadialGradient(-rx * 0.08, ry * 0.15, 0, -rx * 0.08, ry * 0.15, Math.max(rx,ry) * 0.65);
  causticGrd.addColorStop(0,    "rgba(210,245,255,0.22)");
  causticGrd.addColorStop(0.4,  "rgba(190,235,255,0.10)");
  causticGrd.addColorStop(1,    "rgba(0,0,0,0)");

  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = causticGrd;
  ctx.fill();

  // 4. Primary specular highlight — a small bright ellipse in the upper-left
  //    This is the single biggest cue for "this is a glass sphere"
  const hlX = -rx * 0.28;
  const hlY = -ry * 0.32;
  const hlGrd = ctx.createRadialGradient(hlX, hlY, 0, hlX, hlY, Math.max(rx,ry) * 0.38);
  hlGrd.addColorStop(0,    "rgba(255,255,255,0.92)");
  hlGrd.addColorStop(0.3,  "rgba(235,248,255,0.55)");
  hlGrd.addColorStop(0.65, "rgba(210,240,255,0.18)");
  hlGrd.addColorStop(1,    "rgba(0,0,0,0)");

  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = hlGrd;
  ctx.fill();

  // 5. Secondary micro-highlight — tiny bright spot for extra realism
  ctx.beginPath();
  ctx.arc(hlX * 0.6, hlY * 0.6, Math.max(rx, ry) * 0.09, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.fill();

  // 6. Drop shadow beneath — very faint, gives contact shadow on glass
  ctx.restore();
  const shadowGrd = ctx.createRadialGradient(cx, cy + ry + r * 0.15, 0, cx, cy + ry + r * 0.15, r * 0.8);
  shadowGrd.addColorStop(0,   "rgba(0,10,30,0.18)");
  shadowGrd.addColorStop(0.5, "rgba(0,10,30,0.06)");
  shadowGrd.addColorStop(1,   "rgba(0,0,0,0)");
  ctx.beginPath();
  ctx.ellipse(cx, cy + ry + r * 0.05, r * 0.8, r * 0.18, 0, 0, Math.PI * 2);
  ctx.fillStyle = shadowGrd;
  ctx.fill();
}

// ─── Draw the thin water trail of a running drop ──────────────────────────────
function drawTrail(ctx: CanvasRenderingContext2D, trail: { x: number; y: number; r: number }[]) {
  if (trail.length < 3) return;

  // Build a tapered path — wide at the head, near-zero at the tail
  ctx.beginPath();
  for (let i = 0; i < trail.length - 1; i++) {
    const p0 = trail[i];
    const p1 = trail[i + 1];
    const progress = i / (trail.length - 1);
    const width = p0.r * 0.45 * progress;

    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = (-dy / len) * width;
    const ny = (dx / len) * width;

    if (i === 0) {
      ctx.moveTo(p0.x + nx, p0.y + ny);
    } else {
      ctx.lineTo(p0.x + nx, p0.y + ny);
    }
  }
  for (let i = trail.length - 2; i >= 0; i--) {
    const p0 = trail[i];
    const p1 = trail[i + 1];
    const progress = i / (trail.length - 1);
    const width = p0.r * 0.45 * progress;

    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = (-dy / len) * width;
    const ny = (dx / len) * width;

    ctx.lineTo(p0.x - nx, p0.y - ny);
  }
  ctx.closePath();

  // Gradient from transparent at tail → slight water tint at head
  const head = trail[trail.length - 1];
  const tail = trail[0];
  const trailGrd = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
  trailGrd.addColorStop(0,   "rgba(200,235,255,0.00)");
  trailGrd.addColorStop(0.4, "rgba(200,235,255,0.06)");
  trailGrd.addColorStop(1,   "rgba(200,235,255,0.18)");
  ctx.fillStyle = trailGrd;
  ctx.fill();

  // A thin bright centerline — the specular streak on the trail
  ctx.beginPath();
  ctx.moveTo(tail.x, tail.y);
  for (const p of trail) ctx.lineTo(p.x, p.y);
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 0.5;
  ctx.stroke();
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function HeroCondensation({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;
    let beads: StaticBead[] = [];
    let drops: RunningDrop[] = [];
    let tick = 0;

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width  = W;
      canvas.height = H;
      seedBeads();
    };

    const seedBeads = () => {
      beads = Array.from({ length: 90 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 2 + Math.random() * 9,
        rotation: (Math.random() - 0.5) * 0.4,
      }));
    };

    const spawnDrop = (): RunningDrop => ({
      x: 20 + Math.random() * (W - 40),
      y: -16,
      r: 4 + Math.random() * 7,
      speed: 0.35 + Math.random() * 0.8,
      trail: [],
      trailMax: 50 + Math.floor(Math.random() * 50),
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleAmp: 0.25 + Math.random() * 0.55,
      wobbleSpeed: 0.018 + Math.random() * 0.022,
      pauseLeft: 0,
    });

    const loop = () => {
      frameRef.current = requestAnimationFrame(loop);
      ctx.clearRect(0, 0, W, H);
      tick++;

      // ── static beads ──────────────────────────────────────────────────────
      for (const b of beads) {
        drawGlassDrop(ctx, b.x, b.y, b.r);
      }

      // ── running drops ─────────────────────────────────────────────────────
      // Spawn roughly one new drop every ~2.5s
      if (drops.length < 12 && tick % 75 === 0) drops.push(spawnDrop());

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];

        if (d.pauseLeft > 0) {
          d.pauseLeft--;
          // Draw while paused — hanging bead
          drawTrail(ctx, d.trail);
          drawGlassDrop(ctx, d.x, d.y, d.r, 1.15);
          continue;
        }

        // Move
        d.wobblePhase += d.wobbleSpeed;
        d.x += Math.sin(d.wobblePhase) * d.wobbleAmp;
        d.y += d.speed;

        d.trail.push({ x: d.x, y: d.y, r: d.r });
        if (d.trail.length > d.trailMax) d.trail.shift();

        drawTrail(ctx, d.trail);
        drawGlassDrop(ctx, d.x, d.y, d.r, 1.15);  // slightly taller (tear shape)

        // Random pause — drop "sticks" to the glass
        if (Math.random() < 0.003) {
          d.pauseLeft = 30 + Math.floor(Math.random() * 60);
        }

        if (d.y > H + 20) drops.splice(i, 1);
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
