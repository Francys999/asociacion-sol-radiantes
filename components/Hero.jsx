import { siteData } from "@/data/siteData";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.14),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.12),transparent_36%)]" />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-blue-700">
            Comunidad emprendedora organizada
          </span>
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-slate-950 md:text-6xl">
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

        <div className="card-shadow rounded-[2rem] border border-slate-200 bg-white p-5">
          <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">Impacto local</p>
            <div className="mt-8 grid gap-4">
              {siteData.about.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/10 p-5">
                  <p className="text-4xl font-bold">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-blue-500 p-5">
              <p className="text-lg font-semibold">Juntos crecemos más rápido.</p>
              <p className="mt-2 text-sm text-indigo-50">Una red para aprender, colaborar y dar visibilidad a los emprendimientos.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
