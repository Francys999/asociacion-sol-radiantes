"use client";

import { useEffect, useRef, useState } from "react";
import { siteData } from "@/data/siteData";

const counters = [
  { label: "Socios activos", value: 13, suffix: "" },
  { label: "Año de fundación", value: 2023, suffix: "" },
  { label: "Formalizados", value: 100, suffix: "%" },
  { label: "Actividades realizadas", value: 50, suffix: "+" },
];

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [counts, setCounts] = useState(counters.map(() => 0));
  const statsRef = useRef(null);
  const hasCounted = useRef(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const element = statsRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasCounted.current) return;
        hasCounted.current = true;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) {
          setCounts(counters.map((counter) => counter.value));
          return;
        }

        const start = performance.now();
        const duration = 1300;
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounts(counters.map((counter) => Math.round(counter.value * eased)));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-black py-20 text-white md:py-28"
    >
      <video
        className="absolute inset-0 -z-30 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/videos/video-hero.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />

      <div className="container-page relative">
        <div
          className={`max-w-4xl transition-all duration-700 ease-out ${
            isMounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-black/35 px-4 py-2 text-sm font-bold text-amber-300 shadow-lg backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
            Comunidad emprendedora organizada
          </span>

          <h1 className="mt-7 max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
            {siteData.slogan}
          </h1>
          <div className="mt-6 h-1 w-20 rounded-full bg-amber-400" />
          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50 drop-shadow md:text-xl">
            {siteData.description}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#nosotros"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-8 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {siteData.ctaPrimary} <span aria-hidden="true">→</span>
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 px-8 py-4 text-sm font-bold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-blue-900 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {siteData.ctaSecondary}
            </a>
          </div>
        </div>

        <div ref={statsRef} className="mt-14 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-4">
          {counters.map((item, index) => (
            <div
              key={item.label}
              className="group rounded-2xl border border-white/20 bg-black/35 p-4 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/60 hover:bg-black/50 md:p-5"
            >
              <p className="text-3xl font-black text-white md:text-4xl">
                {counts[index]}
                <span className="text-amber-400">{item.suffix}</span>
              </p>
              <div className="mt-3 h-0.5 w-8 bg-amber-400 transition-all duration-300 group-hover:w-12" />
              <p className="mt-3 text-xs font-bold uppercase leading-5 tracking-[0.14em] text-blue-100 md:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#nosotros"
        aria-label="Ir a la siguiente sección"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-white/70 transition hover:text-amber-300 md:block"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7 animate-bounce">
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
