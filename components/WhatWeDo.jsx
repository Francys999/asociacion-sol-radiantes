import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function WhatWeDo() {
  return (
    <section id="hacemos" className="py-20">
      <div className="container-page">
        <SectionTitle
          eyebrow="Qué hacemos"
          title="Funciones principales de la asociación"
          description="La página debe explicar de forma concreta cómo la asociación aporta valor a sus miembros y a la comunidad emprendedora."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {siteData.whatWeDo.map((item, index) => (
            <article key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-7 card-shadow">
              <span className="text-sm font-bold text-blue-600">0{index + 1}</span>
              <h3 className="mt-3 text-2xl font-bold text-slate-950">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
