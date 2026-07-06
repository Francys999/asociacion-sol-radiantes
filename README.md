# Landing Page - Asociación de Emprendedores

Proyecto base desarrollado con Next.js + Tailwind CSS para una landing page informativa de una asociación de emprendedores.

## Tecnologías

- Next.js
- React
- Tailwind CSS
- Despliegue recomendado: Vercel

## Instalación

```bash
npm install
npm run dev
```

Luego abre:

```txt
http://localhost:3000
```

## Estructura principal

```txt
app/
  layout.js
  page.js
  globals.css
components/
  Navbar.jsx
  Hero.jsx
  SectionTitle.jsx
  About.jsx
  MissionVision.jsx
  WhatWeDo.jsx
  Benefits.jsx
  Activities.jsx
  Gallery.jsx
  Allies.jsx
  FAQ.jsx
  Contact.jsx
  Footer.jsx
data/
  siteData.js
```

## Cómo actualizar contenido

La mayoría del contenido se actualiza desde:

```txt
data/siteData.js
```

Ahí puedes cambiar nombre de la asociación, misión, visión, actividades, beneficios, aliados, preguntas frecuentes y datos de contacto.

## Despliegue en Vercel

1. Sube el proyecto a GitHub.
2. Entra a Vercel.
3. Importa el repositorio.
4. Vercel detectará Next.js automáticamente.
5. Presiona Deploy.
