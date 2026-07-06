import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function About() {
  return (
    <section id="nosotros" className="py-20">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="rounded-[2rem] bg-blue-600 p-8 text-white card-shadow">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-100">Identidad</p>
          <h2 className="mt-4 text-3xl font-bold">{siteData.associationName}</h2>
          <p className="mt-5 leading-8 text-indigo-50">
            Esta sección puede usar una foto real de la asociación, una imagen de feria, una reunión o una composición visual de emprendedores.
          </p>
          <div className="mt-8 rounded-2xl bg-white/10 p-5">
            <p className="text-sm text-indigo-100">Ubicación</p>
            <p className="text-xl font-semibold">{siteData.location}</p>
          </div>
        </div>

        <div>
          <SectionTitle eyebrow={siteData.about.eyebrow} title={siteData.about.title} />
          <div className="mt-6 space-y-5 text-lg leading-8 text-slate-600">
            {siteData.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
