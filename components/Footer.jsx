import { siteData } from "@/data/siteData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 py-10 text-white">
      <div className="container-page flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-bold">{siteData.associationName}</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">{siteData.slogan}</p>
        </div>
        <p className="text-sm text-slate-400">© {year} {siteData.shortName}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
