import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function FAQ() {
  return (
    <section className="bg-white py-20">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionTitle
          eyebrow="Preguntas frecuentes"
          title="Información rápida para nuevos interesados"
          description="Encuentra información útil sobre la asociación, sus actividades y las oportunidades de participación para nuevos interesados."
        />

        <div className="space-y-4">
          {siteData.faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <summary className="cursor-pointer list-none font-bold text-slate-950">
                {faq.question}
              </summary>
              <p className="mt-4 leading-7 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
