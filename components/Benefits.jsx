import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function Benefits() {
  return (
    <section className="bg-slate-950 py-20 text-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionTitle
          eyebrow="Beneficios"
          title="¿Por qué formar parte de la asociación?"
          description='Al formar parte de la Asociación de Productores y Comerciantes "El Sol Radiante", los asociados acceden a diversos beneficios orientados a fortalecer su desarrollo personal, productivo, empresarial e institucional.'
          titleClassName="text-white"
          descriptionClassName="text-white"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {siteData.benefits.map((benefit) => (
            <div key={benefit} className="rounded-2xl border border-white/10 bg-white/10 p-5 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 font-bold">✓</span>
              <p className="font-semibold text-slate-100">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
