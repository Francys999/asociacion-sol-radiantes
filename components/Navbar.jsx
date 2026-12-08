"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteData } from "@/data/siteData";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#hacemos", label: "Qué hacemos" },
  { href: "#actividades", label: "Actividades" },
  { href: "#mapa", label: "Ubícanos" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-xl transition-all duration-300 ${scrolled ? "border-slate-200 shadow-[0_10px_30px_rgba(15,23,42,0.08)]" : "border-blue-100"}`}>
      <div className="h-0.5 bg-gradient-to-r from-blue-800 via-blue-600 to-amber-400" />
      <nav className="container-page flex h-[4.75rem] items-center justify-between" aria-label="Navegación principal">
        <a href="#inicio" className="group flex min-w-0 items-center gap-3" aria-label="Ir al inicio">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-white p-1 shadow-sm transition-all duration-300 group-hover:border-amber-300 group-hover:shadow-md">
          <Image
            src="/images/logo.png"
            alt="Logo de la asociación"
            width={52}
            height={52}
            className="h-full w-full object-contain"
          />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-black leading-tight text-blue-950 transition-colors group-hover:text-blue-700 sm:text-[0.95rem]">{siteData.shortName}</p>
            <p className="mt-1 hidden text-[0.68rem] font-semibold uppercase tracking-[0.11em] text-slate-500 sm:block">Asoc. De Productores y comerciantes</p>
          </div>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative rounded-full px-3.5 py-2.5 text-sm font-semibold text-slate-600 transition-colors duration-300 hover:bg-blue-50 hover:text-blue-800"
            >
              {link.label}
              <span className="absolute inset-x-4 bottom-1 h-0.5 origin-center scale-x-0 rounded-full bg-amber-400 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href="#contacto"
            className="ml-3 inline-flex items-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl"
          >
            Hazte socio <span className="text-amber-300" aria-hidden="true">→</span>
          </a>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-800 transition hover:border-amber-300 hover:bg-amber-50 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="menu-movil"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6">
            {open ? <><path d="m6 6 12 12M18 6 6 18" /></> : <><path d="M4 7h16M4 12h16M4 17h16" /></>}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="menu-movil" className="border-t border-blue-100 bg-white/98 shadow-xl lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-800"
              >
                {link.label}<span className="text-amber-500" aria-hidden="true">→</span>
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800"
            >
              Hazte socio <span className="text-amber-300" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
