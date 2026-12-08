import SectionTitle from "@/components/SectionTitle";

const mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=-12.169601%2C-77.022522&travelmode=driving&dir_action=navigate";

export default function MapaInteractivo() {
  return (
    <section id="mapa" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-blue-100/55 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="container-page relative">
        <SectionTitle
          eyebrow="Nuestra ubicación"
          title="Encuéntranos en Vélez Robles, Chorrillos"
          description="Consulta nuestra ubicación exacta en el mapa y planifica tu visita fácilmente."
          center
        />

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] lg:grid lg:h-[520px] lg:grid-cols-[0.38fr_0.62fr]">
          <div className="relative flex flex-col justify-between overflow-hidden bg-blue-900 p-8 text-white md:p-10">
            <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full border-[45px] border-white/[0.04]" />
            <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-blue-700/50 blur-2xl" />

            <div className="relative">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-blue-950 shadow-lg shadow-black/15" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              </span>
              <p className="mt-7 text-xs font-black uppercase tracking-[0.22em] text-amber-300">Ubicación exacta</p>
              <h3 className="mt-3 text-3xl font-bold">Calle Vélez Robles</h3>
              <div className="mt-4 h-1 w-12 rounded-full bg-amber-400" />
              <p className="mt-6 leading-7 text-blue-100">Chorrillos, Lima, Perú. Visítanos para conocer más sobre nuestra asociación y sus actividades.</p>
            </div>

            <div className="relative mt-9">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-blue-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Cómo llegar
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M7 17 17 7M7 7h10v10" /></svg>
              </a>
              <p className="mt-4 text-center text-xs leading-5 text-blue-200">Google Maps calculará la ruta desde tu ubicación.</p>
            </div>
          </div>

          <div className="relative h-[440px] bg-slate-100 lg:h-[520px]">
            <iframe
              title="Mapa de la calle Vélez Robles, Chorrillos"
              src="https://maps.google.com/maps?q=-12.169601,-77.022522&z=18&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 block h-full w-full border-0"
              allowFullScreen
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-slate-900/5" />
          </div>
        </div>
      </div>
    </section>
  );
}
