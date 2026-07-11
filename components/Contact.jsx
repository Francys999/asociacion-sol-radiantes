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
            description="Ponte en contacto con nosotros para solicitar información, conocer nuestras actividades o explorar oportunidades de colaboración con la asociación."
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
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-4 text-sm font-bold text-white shadow-xl transition hover:bg-green-600"
        aria-label="Contactar por WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.149-.672.149s-.771.967-.945 1.167c-.173.199-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.607.134-.133.298-.347.447-.52.149-.173.198-.298.298-.497.099-.199.05-.373-.025-.522-.075-.149-.672-1.611-.92-2.212-.242-.579-.487-.5-.672-.51l-.572-.01c-.199 0-.522.075-.795.373s-1.042 1.018-1.042 2.479 1.067 2.876 1.213 3.074c.149.198 2.1 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.718 2.006-1.412.248-.694.248-1.29.173-1.412-.074-.123-.273-.198-.57-.347z"/>
          <path d="M12.004 2.003C6.48 2.003 2.004 6.478 2.004 12c0 2.116.703 4.07 1.883 5.691L2 22l4.49-1.08A9.94 9.94 0 0 0 12.004 22c5.523 0 10.001-4.476 10.001-10 0-5.523-4.478-9.997-10.001-9.997zm0 18.205c-1.86 0-3.596-.564-5.09-1.531l-.364-.216-2.67.642.713-2.607-.24-.384A8.182 8.182 0 0 1 3.82 12.003c0-4.518 3.665-8.183 8.184-8.183 4.52 0 8.184 3.665 8.184 8.183 0 4.52-3.664 8.205-8.184 8.205z"/>
        </svg>
        WhatsApp
      </a>
    </section>
  );
}
