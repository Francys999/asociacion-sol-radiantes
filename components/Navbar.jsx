"use client";

import { useState } from "react";
import { siteData } from "@/data/siteData";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#hacemos", label: "Qué hacemos" },
  { href: "#actividades", label: "Actividades" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="container-page flex h-20 items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Ir al inicio">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 font-bold text-white">
            {siteData.shortName.slice(0, 1)}
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight text-slate-950">{siteData.shortName}</p>
            <p className="text-xs text-slate-500">Asociación de emprendedores</p>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-600 transition hover:text-blue-600">
              {link.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${siteData.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Abrir menú"
        >
          Menú
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container-page flex flex-col gap-4 py-5">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="font-medium text-slate-700">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
