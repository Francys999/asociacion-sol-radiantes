import { siteData } from "@/data/siteData";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white pt-16 pb-20 md:pt-20 md:pb-28">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.16),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.16),transparent_36%)]" />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            Comunidad emprendedora organizada
          </span>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 md:text-4xl">
            {siteData.slogan}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">{siteData.description}</p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#nosotros" className="rounded-full bg-blue-600 px-7 py-4 text-center font-semibold text-white transition hover:bg-blue-700">
              {siteData.ctaPrimary}
            </a>
            <a href="#contacto" className="rounded-full border border-slate-300 bg-white px-7 py-4 text-center font-semibold text-slate-800 transition hover:border-blue-300 hover:text-blue-700">
              {siteData.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-sky-500 via-cyan-300 to-indigo-600 p-3 shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.85),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.4),transparent_35%)]" />
          <div className="absolute left-4 top-4 h-16 w-16 rounded-full border border-white/40 bg-white/10 blur-xl" />
          <div className="absolute -right-6 bottom-10 h-20 w-20 rounded-full border border-white/30 bg-cyan-200/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-100 p-1">
            <img
              src="/images/foto-principal.png"
              alt="Asociación de emprendedores"
              className="h-full w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
