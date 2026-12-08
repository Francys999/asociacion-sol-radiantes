import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

const allyIcons = [
  <><path d="M3 21h18M5 21V10m14 11V10M3 10h18L12 3 3 10Z" /><path d="M9 14v3m6-3v3" /></>,
  <><path d="m3 10 9-5 9 5-9 5-9-5Z" /><path d="M7 12.5V17c3 2 7 2 10 0v-4.5M21 10v6" /></>,
  <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" /></>,
  <><path d="M8 12h8M12 8v8" /><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6 8 8m8 8 2.4 2.4M18.4 5.6 16 8m-8 8-2.4 2.4" /></>,
];

function AllyIcon({ index }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      {allyIcons[index]}
    </svg>
  );
}

export default function Allies() {
  return (
    <section id="aliados" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-blue-100/55 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-12 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="container-page relative">
        <SectionTitle
          center
          eyebrow="Alianzas"
          title="Construimos vínculos para crecer juntos"
          description="Promovemos la colaboración con instituciones y organizaciones que comparten nuestro compromiso con el comercio formal y el desarrollo de Chorrillos."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteData.allies.map((ally, index) => (
            <article
              key={ally}
              className="group relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600 hover:bg-white hover:shadow-[0_18px_40px_rgba(15,23,42,0.11)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-700 via-blue-500 to-amber-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-amber-300 shadow-lg shadow-blue-700/20 transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-800">
                <AllyIcon index={index} />
              </span>
              <h3 className="mt-5 font-bold leading-6 text-slate-950">{ally}</h3>
              <div className="mx-auto mt-4 h-1 w-8 rounded-full bg-amber-400 transition-all duration-300 group-hover:w-12" />
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center rounded-[1.75rem] border border-blue-200 bg-blue-50/80 px-6 py-7 text-center sm:flex-row sm:justify-between sm:gap-6 sm:text-left">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">Sumemos esfuerzos</p>
            <p className="mt-2 font-bold text-slate-950">¿Tu organización desea colaborar con nosotros?</p>
          </div>
          <a
            href="#contacto"
            className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl sm:mt-0"
          >
            Conversemos <span className="text-amber-300" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
