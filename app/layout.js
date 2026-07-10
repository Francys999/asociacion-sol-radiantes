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
      <body>{children}</body>
    </html>
  );
}
