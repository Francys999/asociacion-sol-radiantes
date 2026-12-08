import "./globals.css";
import { siteData } from "@/data/siteData";

export const metadata = {
  title: `${siteData.associationName}`,
  description: siteData.description,
  keywords: ["asociación", "emprendedores", "landing page", "emprendimiento", "Perú"],
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    title: siteData.associationName,
    description: siteData.description,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="relative overflow-x-hidden bg-white text-slate-900">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-0 top-8 h-72 w-72 rounded-full bg-sky-200/10 blur-3xl" />
          <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-blue-300/10 blur-3xl" />
          <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-200/10 blur-2xl" />
          <div className="absolute inset-x-10 top-44 h-px bg-slate-200/10" />
          <svg className="absolute right-0 bottom-8 h-32 w-[520px] stroke-sky-500/10" viewBox="0 0 520 80" fill="none" preserveAspectRatio="none">
            <path d="M0 40C80 0 160 80 240 40C320 0 400 80 520 40" strokeWidth="2" />
            <path d="M0 52C80 12 160 92 240 52C320 12 400 92 520 52" strokeWidth="2" />
          </svg>
        </div>
        {children}
      </body>
    </html>
  );
}
