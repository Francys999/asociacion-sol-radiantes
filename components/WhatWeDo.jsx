import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function WhatWeDo() {
  return (
    <section id="hacemos" className="py-20">
      <div className="container-page">
        <SectionTitle
          eyebrow="Qué hacemos"
          title="Funciones principales de la asociación"
          description="Conoce las acciones que realiza la asociación para apoyar a sus miembros, fortalecer el comercio formal, gestionar oportunidades y promover el desarrollo de la comunidad emprendedora de Chorrillos."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {siteData.whatWeDo.map((item, index) => (
            <article key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-100 p-7 transition hover:-translate-y-1 hover:shadow-lg">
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
