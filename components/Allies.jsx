import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function Allies() {
  return (
    <section className="py-20">
      <div className="container-page">
        <SectionTitle
          center
          eyebrow="Aliados"
          title="Instituciones y organizaciones que apoyan nuestro crecimiento y desarrollo"
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteData.allies.map((ally) => (
            <div key={ally} className="rounded-2xl border border-slate-200 bg-white p-6 text-center font-semibold text-slate-700 card-shadow">
              {ally}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
