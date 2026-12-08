"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

const slides = [
  {
    src: "/images/foto-quienessomos.png",
    alt: "Integrantes de la asociación El Sol Radiante de Chorrillos",
  },
  {
    src: "/images/foto-principal.png",
    alt: "Emprendedores de Chorrillos participando en una actividad",
  },
];

const highlights = [
  {
    label: "Organización formal",
    text: "Asociación legalmente constituida.",
    path: <><path d="M3 21h18M5 21V10m14 11V10M3 10h18L12 3 3 10Z" /><path d="M9 14v3m6-3v3" /></>,
  },
  {
    label: "Trabajo organizado",
    text: "Crecemos mediante la colaboración.",
    path: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /></>,
  },
  {
    label: "Capacitación",
    text: "Aprendizaje para fortalecer negocios.",
    path: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /></>,
  },
  {
    label: "Oportunidades",
    text: "Ferias y campañas comerciales.",
    path: <><path d="M3 9 5 3h14l2 6M5 13v8h14v-8M9 21v-6h6v6" /><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /></>,
  },
];

function HighlightIcon({ children }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      {children}
    </svg>
  );
}

export default function About() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="nosotros" className="relative overflow-hidden bg-slate-50 py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-8 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="container-page relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <div className="relative lg:pr-2">
          <div className="group relative overflow-hidden rounded-[2rem] shadow-[0_24px_60px_rgba(15,23,42,0.16)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(15,23,42,0.20)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-slate-200">
              {slides.map((slide, index) => (
                <Image
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  priority={index === 0}
                  className={`object-cover transition-all duration-1000 ease-in-out group-hover:scale-[1.02] ${activeSlide === index ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"}`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
              <div className="absolute left-0 top-8 h-14 w-1 rounded-r-full bg-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.55)]" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">El Sol Radiante</p>
                  <p className="mt-1 font-bold text-white">Unidos para crecer</p>
                </div>
                <div className="flex gap-2" aria-label="Seleccionar fotografía">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.alt}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Ver fotografía ${index + 1}`}
                      aria-current={activeSlide === index ? "true" : undefined}
                      className={`h-2 rounded-full transition-all ${activeSlide === index ? "w-7 bg-amber-400" : "w-2 bg-white/70 hover:bg-white"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-4 -mt-3 flex items-center gap-4 rounded-2xl border border-blue-600/20 bg-blue-800 p-4 text-white shadow-xl shadow-blue-950/15 sm:mx-8 sm:-mt-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-blue-950" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M8 2v4m8-4v4M3 10h18" /><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M8 15h.01M12 15h.01M16 15h.01" /></svg>
            </span>
            <div>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-blue-200">Nuestra fundación</p>
              <p className="mt-1 font-bold">1 de abril de 2023</p>
            </div>
          </div>
        </div>

        <div>
          <SectionTitle eyebrow={siteData.about.eyebrow} title={siteData.about.title} />
          <div className="mt-5 h-1 w-16 rounded-full bg-amber-400" />
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Somos una organización legalmente constituida que reúne a productores, comerciantes y emprendedores de Chorrillos para impulsar un comercio formal, responsable y con nuevas oportunidades de crecimiento.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <article key={item.label} className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-amber-300 shadow-md shadow-blue-700/20 transition-transform duration-300 group-hover:scale-105">
                  <HighlightIcon>{item.path}</HighlightIcon>
                </span>
                <div>
                  <h3 className="font-bold text-slate-950">{item.label}</h3>
                  <p className="mt-1 text-sm leading-5 text-slate-600">{item.text}</p>
                </div>
              </article>
            ))}
          </div>

          <a href="#mision-vision" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            Conoce nuestra esencia <span className="text-amber-300" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
