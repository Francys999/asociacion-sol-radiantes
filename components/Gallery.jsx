"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import SectionTitle from "@/components/SectionTitle";

const gallerySlides = [
  {
    src: "/images/foto-quienessomos.png",
    alt: "Integrantes de la asociación El Sol Radiante de Chorrillos",
    eyebrow: "Nuestra comunidad",
    title: "Un equipo que avanza unido",
    caption: "La colaboración entre nuestros asociados es la base para construir nuevas oportunidades y fortalecer el comercio local.",
  },
  {
    src: "/images/foto-principal.png",
    alt: "Comunidad emprendedora de Chorrillos",
    eyebrow: "Emprendimiento local",
    title: "Compromiso que se convierte en acción",
    caption: "Participamos activamente para dar visibilidad al talento, los productos y el trabajo de nuestros emprendedores.",
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goPrev = () => setActiveIndex((current) => (current - 1 + gallerySlides.length) % gallerySlides.length);
  const goNext = () => setActiveIndex((current) => (current + 1) % gallerySlides.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % gallerySlides.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, []);

  const activeSlide = gallerySlides[activeIndex];

  return (
    <section id="galeria" className="relative overflow-hidden bg-slate-50 py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-amber-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="container-page relative">
        <SectionTitle
          center
          eyebrow="Galería"
          title="Nuestra comunidad en imágenes"
          description="Conoce de cerca a las personas y el compromiso que dan vida a El Sol Radiante de Chorrillos."
        />

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] lg:grid lg:h-[560px] lg:grid-cols-[1.45fr_0.55fr]">
          <div className="group relative h-[420px] overflow-hidden bg-slate-200 sm:h-[520px] lg:h-[560px]">
            {gallerySlides.map((slide, index) => (
              <Image
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(min-width: 1024px) 70vw, 100vw"
                priority={index === 0}
                className={`object-cover transition-all duration-1000 ease-in-out group-hover:scale-[1.015] ${activeIndex === index ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"}`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-blue-950/15" />

            <div className="absolute bottom-5 left-5 flex gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Fotografía anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/90 text-blue-900 shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Siguiente fotografía"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/90 text-blue-900 shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>

            <p className="absolute bottom-6 right-6 text-sm font-black tracking-[0.18em] text-white drop-shadow">
              {String(activeIndex + 1).padStart(2, "0")} <span className="text-amber-300">/</span> {String(gallerySlides.length).padStart(2, "0")}
            </p>
          </div>

          <div className="relative flex h-[390px] flex-col justify-between overflow-hidden bg-blue-900 p-7 text-white sm:h-[360px] sm:p-9 lg:h-[560px] lg:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border-[45px] border-white/[0.04]" />
            <div className="relative">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-amber-300">{activeSlide.eyebrow}</p>
              <div className="mt-4 h-1 w-12 rounded-full bg-amber-400" />
              <h3 className="mt-6 line-clamp-2 text-2xl font-bold leading-tight md:text-3xl">{activeSlide.title}</h3>
              <p className="mt-5 line-clamp-4 leading-7 text-blue-100">{activeSlide.caption}</p>
            </div>

            <div className="relative mt-10 grid grid-cols-2 gap-3 lg:grid-cols-1">
              {gallerySlides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Ver ${slide.title}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`group/thumb flex items-center gap-3 rounded-xl border p-2 text-left transition-all duration-300 ${activeIndex === index ? "border-amber-300 bg-white/15" : "border-white/10 bg-white/[0.06] hover:border-white/30 hover:bg-white/10"}`}
                >
                  <span className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-blue-950">
                    <Image src={slide.src} alt="" fill sizes="56px" className="object-cover transition-transform duration-300 group-hover/thumb:scale-105" />
                  </span>
                  <span className="hidden text-xs font-bold leading-4 text-blue-50 sm:block lg:line-clamp-2">{slide.eyebrow}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
