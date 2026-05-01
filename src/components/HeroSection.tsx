"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import HeroCondensation from "./HeroCondensation";

export default function HeroSection() {
  // clarity animates the RIGHT side of the image from blurred → clear
  // The LEFT (copy) side stays permanently frosted regardless
  const [clarity, setClarity] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    const DURATION = 3400;

    const animate = (ts: number) => {
      if (!start) start = ts;
      const t = Math.min((ts - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setClarity(eased);
      if (t < 1) requestAnimationFrame(animate);
    };
    const raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Right-side blur weakens as clarity grows; left side stays locked at 20px
  const rightBlurPx = Math.round(18 * (1 - clarity));

  return (
    <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden pt-[52px] md:pt-[56px]">
      {/* ── Background image — full bleed ── */}
      <Image
        src="/hero-trapura-system.png"
        alt="Sistema de tratamiento de agua Trapura"
        fill
        className="object-cover object-center"
        priority
      />

      {/* ── Permanent dark + frosted panel covering the COPY AREA ─────────────
          This never changes with clarity — it ensures text always pops.
          Covers roughly left 55% of the screen.
      ────────────────────────────────────────────────────────────────────── */}
      {/* Dark gradient anchored left */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: `linear-gradient(to right,
            rgba(8,16,36,0.92) 0%,
            rgba(8,16,36,0.85) 30%,
            rgba(8,16,36,0.60) 52%,
            rgba(8,16,36,0.10) 72%,
            rgba(8,16,36,0.00) 100%)`,
        }}
      />

      {/* Permanent blur layer — left 55%, hard edge at 60% */}
      <div
        className="absolute inset-0 z-20"
        style={{
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 45%, rgba(0,0,0,0.5) 58%, rgba(0,0,0,0) 65%)",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 45%, rgba(0,0,0,0.5) 58%, rgba(0,0,0,0) 65%)",
        }}
      />

      {/* ── Animated clarity reveal — RIGHT side only ─────────────────────── */}
      {rightBlurPx > 0 && (
        <div
          className="absolute inset-0 z-21"
          style={{
            backdropFilter: `blur(${rightBlurPx}px)`,
            WebkitBackdropFilter: `blur(${rightBlurPx}px)`,
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,1) 100%)",
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,1) 100%)",
          }}
        />
      )}

      {/* ── Condensation canvas — over the frosted left panel ────────────────
          Always active, always visible. Masked to the left/blurred half.
      ────────────────────────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 z-25 pointer-events-none"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 40%, rgba(0,0,0,0.2) 62%, rgba(0,0,0,0) 72%)",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 40%, rgba(0,0,0,0.2) 62%, rgba(0,0,0,0) 72%)",
        }}
      >
        <HeroCondensation />
      </div>

      {/* ── Copy — always on top ─────────────────────────────────────────── */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-20">
        <div className="max-w-2xl flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-white/80 mb-5 tracking-wide uppercase backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#06b6d4]"></span>
            Más de 30 años resolviendo problemas de agua
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-5 text-white drop-shadow-lg">
            Instale el sistema de filtración correcto{" "}
            <span className="text-[#38bdf8]">desde la primera vez.</span>
          </h1>

          <p className="text-base md:text-lg text-white/80 max-w-lg mb-7 leading-relaxed">
            Diagnóstico, equipos e instalación profesional para hogares, comercios e industrias que no pueden darse el lujo de equivocarse.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              href="/contacto"
              className="px-7 py-3 rounded-full bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold text-sm text-center transition-all shadow-[0_4px_24px_rgba(14,165,233,0.4)]"
            >
              Solicitar diagnóstico técnico
            </Link>
            <Link
              href="/contacto"
              className="px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm text-center transition-all border border-white/30 backdrop-blur-sm"
            >
              Hablar con un especialista
            </Link>
          </div>

          <div className="mt-6 flex items-center gap-3 text-xs text-white/60 font-medium">
            <svg className="w-4 h-4 text-[#38bdf8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Respuesta técnica en menos de 24 horas</span>
          </div>
          <p className="text-xs text-white/40 mt-2">
            Sin sobreventa. Sin soluciones genéricas. Solo la recomendación correcta para su agua.
          </p>
        </div>
      </div>
    </section>
  );
}
