import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function Activities() {
  return (
    <section id="actividades" className="py-20">
      <div className="container-page">
        <SectionTitle
          center
          eyebrow="Actividades"
          title="Programas, eventos e iniciativas"
          description="Conoce las actividades, campañas, ferias y proyectos que impulsa la asociación para promover la participación de sus miembros, fortalecer sus oportunidades comerciales y contribuir al desarrollo local."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {siteData.activities.map((activity) => (
            <article key={activity.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-7 card-shadow">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">{activity.date}</p>
              <h3 className="mt-4 text-xl font-bold text-slate-950">{activity.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{activity.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
