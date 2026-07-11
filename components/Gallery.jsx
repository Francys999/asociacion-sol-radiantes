import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function Gallery() {
  return (
    <section className="bg-white py-20">
      <div className="container-page">
        <SectionTitle
          eyebrow="Galería"
          title="Momentos que representan nuestra labor"
          description="Conoce algunos de los momentos más importantes de nuestra asociación, como ferias, reuniones, actividades y espacios de participación junto a nuestros asociados."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.gallery.map((item, index) => (
            <div key={item} className="group relative min-h-48 overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-200 to-blue-100 p-6">
              <div className="absolute inset-0 bg-slate-950/0 transition group-hover:bg-slate-950/10" />
              <span className="relative rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-blue-700">Imagen {index + 1}</span>
              <h3 className="relative mt-20 text-2xl font-bold text-slate-950">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
