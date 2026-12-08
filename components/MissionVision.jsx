import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

const icons = [
  <svg key="mission" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <path d="m15 9 5-5m0 0v4m0-4h-4" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>,
  <svg key="vision" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
    <circle cx="12" cy="12" r="2.75" />
    <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
  </svg>,
  <svg key="values" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M12 20.5S4 16 4 9.7A4.2 4.2 0 0 1 11.2 6L12 7l.8-1A4.2 4.2 0 0 1 20 9.7c0 6.3-8 10.8-8 10.8Z" />
    <path d="m8.5 12 2.2 2.2 4.8-5" />
  </svg>,
];

const values = ["Honestidad", "Responsabilidad", "Respeto", "Solidaridad", "Trabajo en equipo"];

export default function MissionVision() {
  const [mission, vision, principles] = siteData.missionVision;

  return (
    <section id="mision-vision" className="relative overflow-hidden bg-slate-50 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />

      <div className="container-page relative">
        <SectionTitle
          center
          eyebrow="Nuestra esencia"
          title="Misión, visión y valores"
          description="Los principios que definen quiénes somos, hacia dónde vamos y cómo trabajamos cada día por los emprendedores de Chorrillos."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {[mission, vision].map((item, index) => (
            <article
              key={item.title}
              className="group relative min-h-[330px] overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-[0_18px_55px_rgba(15,23,42,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(15,23,42,0.14)] md:p-10"
            >
              <span className="absolute right-7 top-3 select-none text-[8rem] font-black leading-none text-slate-100 transition-colors duration-500 group-hover:text-blue-50" aria-hidden="true">
                0{index + 1}
              </span>
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-700/25 transition duration-500 group-hover:rotate-3 group-hover:scale-105 group-hover:bg-amber-400 group-hover:text-slate-950">
                <span className="h-7 w-7">{icons[index]}</span>
              </div>
              <div className="relative mt-10 max-w-md">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600">Nuestro compromiso</p>
                <h3 className="mt-2 text-3xl font-black tracking-tight text-slate-950">{item.title}</h3>
                <div className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-blue-700 to-amber-400 transition-all duration-500 group-hover:w-24" />
                <p className="mt-5 text-[1.02rem] leading-7 text-slate-600">{item.text}</p>
              </div>
            </article>
          ))}

          <article className="relative overflow-hidden rounded-[2rem] bg-[#0b2a4a] p-8 text-white shadow-[0_24px_65px_rgba(11,42,74,0.22)] lg:col-span-2 md:p-10">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[48px] border-blue-500/15" />
            <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.035),transparent_45%)]" />
            <div className="pointer-events-none absolute bottom-0 left-1/3 h-px w-2/3 bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />
            <div className="relative grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20">
                  <span className="h-7 w-7">{icons[2]}</span>
                </div>
                <p className="mt-7 text-xs font-bold uppercase tracking-[0.24em] text-amber-400">Lo que nos une</p>
                <h3 className="mt-2 text-3xl font-black tracking-tight">{principles.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{principles.text}</p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2" aria-label="Nuestros valores">
                {values.map((value, index) => (
                  <li
                    key={value}
                    className={`group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-4 backdrop-blur-sm transition duration-300 hover:border-amber-400/50 hover:bg-white/[0.1] ${index === values.length - 1 ? "sm:col-span-2" : ""}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600/30 text-sm font-bold text-blue-200 transition group-hover:bg-amber-400 group-hover:text-slate-950">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-semibold text-slate-100">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
