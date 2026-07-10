import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function MissionVision() {
  return (
    <section className="bg-white py-20">
      <div className="container-page">
        <SectionTitle
          center
          eyebrow="Base institucional"
          title="Misión, visión y valores"
          description="Conoce los principios que orientan nuestro trabajo como asociación, nuestro propósito con los asociados y la visión que guía nuestro crecimiento en beneficio del comercio formal en Chorrillos."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {siteData.missionVision.map((item) => (
            <article key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-200 text-xl font-bold text-blue-700">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-950">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
