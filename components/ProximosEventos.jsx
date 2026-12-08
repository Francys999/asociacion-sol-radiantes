import SectionTitle from "@/components/SectionTitle";

const eventos = [
  { date: "01 ene – 31 mar", title: "Campaña de Verano", emoji: "☀️" },
  { date: "20 mar – 15 abr", title: "Campaña Escolar", emoji: "🎒" },
  { date: "14 feb", title: "San Valentín", emoji: "❤️" },
  { date: "08 mar", title: "Día Internacional de la Mujer", emoji: "👩" },
  { date: "2º domingo de may", title: "Día de la Madre", emoji: "👩‍👧" },
  { date: "3º domingo de jun", title: "Día del Padre", emoji: "👨" },
  { date: "06 jul", title: "Día del Maestro", emoji: "👨‍🏫" },
  { date: "28 y 29 jul", title: "Fiestas Patrias", peruFlag: true },
  { date: "3º domingo de ago", title: "Día del Niño", emoji: "👧" },
  { date: "21 sep", title: "Día de la Flor Amarilla", emoji: "🌻" },
  { date: "23 sep", title: "Día de la Primavera", emoji: "🌸" },
  { date: "31 oct", title: "Halloween", emoji: "🎃" },
  { date: "01 nov – 31 dic", title: "Campaña Navideña", emoji: "🎄" },
];

export default function ProximosEventos() {
  return (
    <section id="proximos-eventos" className="relative overflow-hidden bg-slate-50 py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 bottom-16 h-72 w-72 rounded-full bg-amber-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="container-page relative">
        <SectionTitle
          eyebrow="Próximos eventos"
          title="Un año lleno de oportunidades"
          description="Conoce las fechas y campañas que organizan nuestra participación comercial a lo largo del año."
          center
        />

        <div className="mx-auto mt-10 flex w-fit items-center gap-3 rounded-full border border-blue-200 bg-white px-5 py-3 shadow-sm">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-700 text-amber-300" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M8 2v4m8-4v4M3 10h18" /><rect x="3" y="4" width="18" height="18" rx="2" /></svg>
          </span>
          <div>
            <p className="text-[0.65rem] font-black uppercase tracking-[0.18em] text-blue-700">Calendario anual</p>
            <p className="text-sm font-bold text-slate-900">13 fechas y campañas comerciales</p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {eventos.map((evento, index) => (
            <article
              key={evento.title}
              className={`group relative flex min-h-32 items-center gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-[0_16px_35px_rgba(15,23,42,0.11)] ${index === eventos.length - 1 ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.625rem)] lg:col-span-1 lg:col-start-2 lg:w-full" : ""}`}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-700 via-blue-500 to-amber-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-2xl shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-amber-300 group-hover:bg-amber-50" aria-hidden="true">
                {evento.peruFlag ? (
                  <span className="grid h-7 w-10 grid-cols-3 overflow-hidden rounded-sm border border-slate-200 shadow-sm">
                    <span className="bg-red-600" />
                    <span className="bg-white" />
                    <span className="bg-red-600" />
                  </span>
                ) : evento.emoji}
              </span>
              <div className="min-w-0">
                <p className="text-[0.65rem] font-black uppercase tracking-[0.15em] text-blue-700">{evento.date}</p>
                <h3 className="mt-2 font-bold leading-5 text-slate-950">{evento.title}</h3>
              </div>
              <span className="absolute bottom-3 right-4 text-xs font-black text-slate-200 transition-colors duration-300 group-hover:text-amber-300" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-5 text-center">
          <p className="max-w-xl text-sm leading-6 text-slate-500">Las fechas pueden actualizarse según la organización de cada campaña y las disposiciones correspondientes.</p>
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            Consultar una campaña <span className="text-amber-300" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
