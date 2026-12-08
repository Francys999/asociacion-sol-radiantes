import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

const functionIcons = [
  <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  <><path d="M3 21h18M5 21V10m14 11V10M3 10h18L12 3 3 10Z" /><path d="M9 14v3m6-3v3" /></>,
  <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18M16 10a4 4 0 0 1-8 0" /></>,
  <><path d="m9 12 2 2 4-4" /><path d="M21 12a9 9 0 1 1-5.3-8.2" /></>,
  <><path d="M3 9 5 3h14l2 6M5 13v8h14v-8M9 21v-6h6v6" /><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /></>,
  <><path d="m8 12 2 2 4-4" /><path d="M17 7.5a3 3 0 1 0-2.8-4M7 7.5a3 3 0 1 1 2.8-4M3 21v-2a5 5 0 0 1 5-5h1m12 7v-2a5 5 0 0 0-5-5h-1" /><path d="M8 18h8" /></>,
];

function FunctionIcon({ index }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
    >
      {functionIcons[index]}
    </svg>
  );
}

export default function WhatWeDo() {
  return (
    <section id="hacemos" className="relative overflow-hidden bg-slate-50 py-20 md:py-28">
      <div className="pointer-events-none absolute -left-20 bottom-24 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="container-page relative">
        <SectionTitle
          eyebrow="Qué hacemos"
          title="Funciones principales de la asociación"
          description="Conoce las acciones que realiza la asociación para apoyar a sus miembros, fortalecer el comercio formal, gestionar oportunidades y promover el desarrollo de la comunidad emprendedora de Chorrillos."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-7">
          {siteData.whatWeDo.map((item, index) => (
            <article
              key={item.title}
              className={`group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600 hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)] md:p-8 ${index % 2 === 1 ? "md:translate-y-3 md:hover:translate-y-1.5" : ""}`}
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[4rem] bg-gradient-to-bl from-blue-50 to-transparent transition-colors duration-300 group-hover:from-amber-50" />

              <div className="relative flex items-start justify-between gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-amber-300 shadow-lg shadow-blue-700/20 transition-transform duration-300 group-hover:scale-105 group-hover:bg-blue-800">
                  <FunctionIcon index={index} />
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-xs font-black text-blue-700 transition-colors duration-300 group-hover:border-blue-700 group-hover:bg-blue-700 group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-950 md:text-2xl">{item.title}</h3>
              <div className="mt-3 h-1 w-10 rounded-full bg-amber-400 transition-all duration-300 group-hover:w-16" />
              <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
