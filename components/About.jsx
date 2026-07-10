import Image from "next/image";
import { siteData } from "@/data/siteData";
import SectionTitle from "@/components/SectionTitle";

export default function About() {
  return (
    <section id="nosotros" className="py-20">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="rounded-[2rem] bg-blue-600 p-8 text-white card-shadow">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-100">Identidad</p>
          <h2 className="mt-4 text-3xl font-bold">{siteData.associationName}</h2>
          <div className="mt-5 rounded-lg overflow-hidden">
            <Image
              src="/images/foto-quienessomos.png"
              alt="Foto de la asociación de emprendedores"
              width={400}
              height={300}
              className="w-full h-auto"
            />
          </div>
        </div>

        <div>
          <SectionTitle eyebrow={siteData.about.eyebrow} title={siteData.about.title} />
          <div className="mt-6 space-y-5 text-lg leading-8 text-slate-600">
            {siteData.about.paragraphs.map((paragraph) => (
              <p key={paragraph} dangerouslySetInnerHTML={{ __html: paragraph }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
