import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

const inquiries = [
  { title: "Quiero ser socio", text: "Conoce los requisitos y beneficios de formar parte de la asociación.", message: "Hola, quiero información para formar parte de la asociación." },
  { title: "Consultar una campaña", text: "Pregunta por fechas, espacios disponibles y formas de participación.", message: "Hola, quiero consultar sobre las campañas y próximas actividades." },
  { title: "Proponer una alianza", text: "Conversemos sobre oportunidades de colaboración institucional.", message: "Hola, quiero conversar sobre una posible alianza con la asociación." },
];

const whatsappUrl = (message) => `https://wa.me/${siteData.whatsapp}?text=${encodeURIComponent(message)}`;

function WhatsAppIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.149-.672.149s-.771.967-.945 1.167c-.173.199-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.607.134-.133.298-.347.447-.52.149-.173.198-.298.298-.497.099-.199.05-.373-.025-.522-.075-.149-.672-1.611-.92-2.212-.242-.579-.487-.5-.672-.51l-.572-.01c-.199 0-.522.075-.795.373s-1.042 1.018-1.042 2.479 1.067 2.876 1.213 3.074c.149.198 2.1 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.718 2.006-1.412.248-.694.248-1.29.173-1.412-.074-.123-.273-.198-.57-.347Z" />
      <path d="M12.004 2.003C6.48 2.003 2.004 6.478 2.004 12c0 2.116.703 4.07 1.883 5.691L2 22l4.49-1.08A9.94 9.94 0 0 0 12.004 22c5.523 0 10.001-4.476 10.001-10 0-5.523-4.478-9.997-10.001-9.997Zm0 18.205c-1.86 0-3.596-.564-5.09-1.531l-.364-.216-2.67.642.713-2.607-.24-.384A8.182 8.182 0 0 1 3.82 12.003c0-4.518 3.665-8.183 8.184-8.183 4.52 0 8.184 3.665 8.184 8.183 0 4.52-3.664 8.205-8.184 8.205Z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contacto" className="relative overflow-hidden bg-slate-50 py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="container-page relative">
        <SectionTitle center eyebrow="Contacto" title="Conversemos por WhatsApp" description="Elige el motivo de tu consulta y escríbenos directamente. Te orientaremos de forma rápida y personalizada." />

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] lg:grid lg:grid-cols-[0.4fr_0.6fr]">
          <div className="relative flex flex-col justify-between overflow-hidden bg-blue-900 p-8 text-white md:p-10">
            <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border-[50px] border-white/[0.04]" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-blue-700/50 blur-2xl" />

            <div className="relative">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500 text-white shadow-lg shadow-black/15"><WhatsAppIcon className="h-8 w-8" /></span>
              <p className="mt-7 text-xs font-black uppercase tracking-[0.22em] text-amber-300">Atención directa</p>
              <h3 className="mt-3 text-3xl font-bold leading-tight">Estamos listos para orientarte</h3>
              <div className="mt-5 h-1 w-12 rounded-full bg-amber-400" />
              <p className="mt-6 leading-7 text-blue-100">Comunícate con nuestro equipo para resolver tus dudas sobre asociación, campañas y alianzas.</p>
            </div>

            <div className="relative mt-9">
              <a href={whatsappUrl("Hola, quiero recibir información sobre la asociación.")} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-green-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-black/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-600 hover:shadow-xl">
                Iniciar conversación <span aria-hidden="true">→</span>
              </a>
              <p className="mt-4 text-center text-xs leading-5 text-blue-200">Se abrirá WhatsApp con un mensaje listo para enviar.</p>
            </div>
          </div>

          <div className="p-7 md:p-10 lg:p-12">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">¿En qué podemos ayudarte?</p>
            <h3 className="mt-3 text-2xl font-bold text-slate-950">Selecciona una opción</h3>

            <div className="mt-7 grid gap-4">
              {inquiries.map((inquiry, index) => (
                <a key={inquiry.title} href={whatsappUrl(inquiry.message)} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-white hover:shadow-lg">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-sm font-black text-amber-300 shadow-md shadow-blue-700/20 transition-transform duration-300 group-hover:scale-105">0{index + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-slate-950">{inquiry.title}</span>
                    <span className="mt-1 block text-sm leading-5 text-slate-600">{inquiry.text}</span>
                  </span>
                  <span className="text-xl font-bold text-blue-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-amber-500" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <a href={whatsappUrl("Hola, quisiera recibir información sobre la asociación El Sol Radiante de Chorrillos.")} target="_blank" rel="noreferrer" className="pulse-soft fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-green-600 hover:shadow-2xl" aria-label="Pedir información por WhatsApp" title="Pedir información por WhatsApp">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </section>
  );
}
