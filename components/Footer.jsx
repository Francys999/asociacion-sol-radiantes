import Image from "next/image";
import { siteData } from "@/data/siteData";

const footerLinks = [
  { href: "#nosotros", label: "Quiénes somos" },
  { href: "#mision-vision", label: "Misión y visión" },
  { href: "#hacemos", label: "Qué hacemos" },
  { href: "#actividades", label: "Actividades" },
  { href: "#aliados", label: "Alianzas" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#071f38] text-white">
      <div className="h-1 bg-gradient-to-r from-blue-700 via-blue-500 to-amber-400" />
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-blue-700/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-amber-400/[0.07] blur-3xl" />

      <div className="container-page relative grid gap-10 py-14 md:grid-cols-[1.25fr_0.75fr_0.9fr] md:gap-12 md:py-16">
        <div>
          <a href="#inicio" className="group inline-flex items-center gap-4" aria-label="Volver al inicio">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white p-1.5 shadow-lg transition-all duration-300 group-hover:border-amber-300 group-hover:shadow-xl">
              <Image src="/images/logo.png" alt="Logo de la asociación" width={58} height={58} className="h-full w-full object-contain" />
            </span>
            <div>
              <p className="font-black leading-tight text-white">{siteData.shortName}</p>
              <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-amber-300">Chorrillos · Lima</p>
            </div>
          </a>
          <p className="mt-6 max-w-md text-sm leading-7 text-blue-100">{siteData.slogan}. Trabajamos unidos por un comercio formal, responsable y con mayores oportunidades.</p>
          <a href="#contacto" className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400 hover:text-blue-950">
            Forma parte de la asociación <span aria-hidden="true">→</span>
          </a>
        </div>

        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Explora</p>
          <nav className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-1" aria-label="Navegación del pie de página">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="group flex items-center gap-2 text-sm font-semibold text-blue-100 transition-colors duration-300 hover:text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 transition-colors duration-300 group-hover:bg-amber-400" />
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Contacto</p>
          <div className="mt-5 space-y-4">
            <a href={`mailto:${siteData.email}`} className="flex items-start gap-3 text-sm text-blue-100 transition-colors hover:text-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              <span className="break-all">{siteData.email}</span>
            </a>
            <p className="flex items-start gap-3 text-sm text-blue-100">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              {siteData.location}, Lima, Perú
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {siteData.socialLinks.map((link) => (
              <a key={link.name} href={link.url} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 text-xs font-bold text-blue-100 transition-all duration-300 hover:border-amber-300 hover:bg-amber-400 hover:text-blue-950">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-xs text-blue-200 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteData.shortName}. Todos los derechos reservados.</p>
          <a href="#inicio" className="inline-flex items-center gap-2 font-bold text-blue-100 transition-colors hover:text-amber-300">
            Volver arriba
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="m18 15-6-6-6 6" /></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
