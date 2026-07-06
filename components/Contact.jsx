import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function Contact() {
  return (
    <section id="contacto" className="py-20">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionTitle
            eyebrow="Contacto"
            title="Comunícate con la asociación"
            description="Esta sección debe facilitar que emprendedores, aliados o ciudadanos puedan solicitar información de manera rápida."
          />

          <div className="mt-8 space-y-4 text-slate-700">
            <p><strong>Correo:</strong> {siteData.email}</p>
            <p><strong>Ubicación:</strong> {siteData.location}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              {siteData.socialLinks.map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-700">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 card-shadow">
          <form className="grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="name">Nombre</label>
              <input id="name" type="text" placeholder="Tu nombre" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="email">Correo</label>
              <input id="email" type="email" placeholder="tu.correo@email.com" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="message">Mensaje</label>
              <textarea id="message" rows="5" placeholder="Escribe tu consulta" className="w-full resize-none rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500" />
            </div>
            <a
              href={`https://wa.me/${siteData.whatsapp}?text=Hola%2C%20quiero%20información%20sobre%20la%20asociación`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-blue-600 px-6 py-4 text-center font-semibold text-white transition hover:bg-blue-700"
            >
              Enviar consulta por WhatsApp
            </a>
            <p className="text-sm leading-6 text-slate-500">
              Nota: este formulario es visual. Para activarlo luego podemos conectarlo a Formspree, Google Forms, Resend o una API propia.
            </p>
          </form>
        </div>
      </div>

      <a
        href={`https://wa.me/${siteData.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-green-500 px-5 py-4 text-sm font-bold text-white shadow-xl transition hover:bg-green-600"
      >
        WhatsApp
      </a>
    </section>
  );
}
