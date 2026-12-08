import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";

const testimonials = [
  {
    photo: "/images/foto-quienessomos.png",
    name: "María Pérez",
    role: "Socia - Vendedora",
    text: "Formar parte de la asociación cambió mi negocio: ahora participo en ferias y vendemos más cada mes.",
  },
  {
    photo: "/images/foto-principal.png",
    name: "José Ramos",
    role: "Socio · Productor",
    text: "Las capacitaciones me ayudaron a formalizar mi puesto y mejorar la presentación de mis productos.",
  },
  {
    photo: "/images/foto-quienessomos.png",
    name: "Lucía Torres",
    role: "Socia - Emprendedora",
    text: "La asociación me dio visibilidad y apoyo para acceder a puntos de venta locales.",
  },
];

export default function Testimonios() {
  return (
    <section id="testimonios" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-blue-100/55 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="container-page relative">
        <SectionTitle
          eyebrow="Testimonios"
          title="Voces que reflejan nuestro propósito"
          description="Experiencias de quienes crecen, aprenden y encuentran nuevas oportunidades formando parte de nuestra comunidad."
          center
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3 md:items-start">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className={`group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600 hover:bg-white hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)] ${index === 1 ? "md:mt-6" : ""}`}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-700 via-blue-500 to-amber-400 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute right-6 top-5 font-serif text-7xl leading-none text-blue-100 transition-colors duration-300 group-hover:text-amber-100" aria-hidden="true">“</span>

              <div className="relative flex items-center gap-4">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-slate-200 shadow-md ring-2 ring-blue-100 transition-all duration-300 group-hover:ring-amber-300">
                  <Image
                    src={testimonial.photo}
                    alt={`Fotografía de ${testimonial.name}`}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <div>
                  <h3 className="font-bold text-slate-950">{testimonial.name}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-blue-700">{testimonial.role.replace(" - ", " · ")}</p>
                </div>
              </div>

              <div className="mt-6 h-1 w-10 rounded-full bg-amber-400 transition-all duration-300 group-hover:w-16" />
              <blockquote className="mt-5 text-[1.05rem] leading-7 text-slate-700">
                “{testimonial.text}”
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
