import SectionTitle from "@/components/SectionTitle";

const highlights = [
  { label: "Socios", description: "Trabajo conjunto con asociados comprometidos." },
  { label: "Ferias", description: "Eventos y campañas de comercialización local." },
  { label: "Capacitación", description: "Sesiones para fortalecer habilidades y formalización." },
  { label: "Municipalidad", description: "Alianzas con autoridades para mayor credibilidad." },
  { label: "Módulos", description: "Espacios de atención y presencia en terreno." },
  { label: "Campañas", description: "Promociones que generan visibilidad y ventas." },
];

export default function InstitutionalVideo() {
  return (
    <section id="video" className="py-20">
      <div className="container-page">
        <SectionTitle
          eyebrow="Video institucional"
          title="Conoce nuestro impacto en acción"
          description="40 segundos mostrando a nuestros socios, ferias, capacitación, municipalidad, módulos y campañas para generar confianza desde el primer vistazo."
          center
        />

        <div className="mt-12 mx-auto w-full max-w-4xl">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-[0_25px_70px_rgba(15,23,42,0.12)]">
            <video
              src="/video/institucional.mp4"
              poster="/images/foto-principal.png"
              controls
              preload="metadata"
              className="aspect-video w-full object-cover transition duration-500 ease-out hover:scale-[1.01]"
            >
              Tu navegador no admite la reproducción de video.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
