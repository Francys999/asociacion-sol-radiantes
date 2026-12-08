import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

const activityIcons = [
  <><path d="M3 9 5 3h14l2 6M5 13v8h14v-8M9 21v-6h6v6" /><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /></>,
  <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5M8 7h8m-8 4h5" /></>,
  <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 12h8m-4-4v8M8 3v3m8-3v3" /></>,
];

function ActivityIcon({ index }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      {activityIcons[index]}
    </svg>
  );
}

export default function Activities() {
  return (
    <section id="actividades" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-blue-100/55 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-8 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="container-page relative">
        <SectionTitle
          center
          eyebrow="Actividades"
          title="Acciones que crean oportunidades"
          description="Impulsamos espacios de venta, aprendizaje y difusión para fortalecer los negocios de nuestros asociados y acercarlos a nuevas oportunidades."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {siteData.activities.map((activity, index) => (
            <article
              key={activity.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600 hover:bg-white hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-700 via-blue-500 to-amber-400 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-100/70 transition-colors duration-300 group-hover:bg-amber-100/70" />

              <div className="relative flex items-start justify-between gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-amber-300 shadow-lg shadow-blue-700/20 transition-transform duration-300 group-hover:scale-105 group-hover:bg-blue-800">
                  <ActivityIcon index={index} />
                </span>
                <span className="rounded-full border border-blue-200 bg-white/90 px-3 py-1.5 text-[0.68rem] font-black uppercase tracking-[0.16em] text-blue-700 shadow-sm">
                  {activity.date}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-950">{activity.title}</h3>
              <div className="mt-3 h-1 w-10 rounded-full bg-amber-400 transition-all duration-300 group-hover:w-16" />
              <p className="mt-4 leading-7 text-slate-600">{activity.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#proximos-eventos"
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-6 py-3.5 text-sm font-bold text-blue-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-700 hover:bg-blue-700 hover:text-white hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Ver calendario de campañas <span className="text-amber-500" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
