import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function Benefits() {
  return (
    <section className="relative overflow-hidden bg-[#0b2a4a] py-20 text-white md:py-28">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.035),transparent_45%)]" />

      <div className="container-page relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <SectionTitle
            eyebrow="Beneficios"
            title="¿Por qué formar parte de la asociación?"
            description="Al unirte a El Sol Radiante accedes a respaldo, formación y oportunidades pensadas para fortalecer tu negocio y ayudarte a crecer dentro del comercio formal."
            titleClassName="text-white"
            descriptionClassName="text-blue-100"
          />

          <a
            href="#contacto"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-black/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Únete a nuestra asociación <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {siteData.benefits.map((benefit) => (
            <div
              key={benefit}
              className="group rounded-2xl border border-blue-200/15 bg-white/[0.08] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/60 hover:bg-white/[0.12] hover:shadow-[0_16px_35px_rgba(0,0,0,0.18)]"
            >
              <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full border border-amber-300/50 bg-amber-400 text-sm font-black text-slate-950 shadow-sm transition-transform duration-300 group-hover:scale-105">✓</span>
              <p className="font-semibold leading-6 text-blue-50">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
