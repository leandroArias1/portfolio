export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  demo?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "lubricentro",
    title: "Sistema de Stock - Lubricentro",
    description:
      "Aplicación web para gestionar productos, categorías y stock en tiempo real para un negocio físico.",
    stack: ["React", "Node.js", "MongoDB"],
    image: "/projects/lubricentro.png",
    demo: "https://phenomenal-granita-92f9ab.netlify.app/",
    repo: "https://github.com/leandroArias1/frontend-lubricentro",
  },
  {
    slug: "ecommerce",
    title: "VOLT: E-commerce de ropa",
    description:
      "Tienda online de ropa (demo) con catálogo, filtros, carrito y cupones. Sin pagos reales.",
    stack: ["React", "Vite", "Tailwind", "Zustand"],
    image: "/projects/volt.png",
    repo: "https://github.com/leandroArias1/e-commerce",
  },
  {
    slug: "barricas",
    title: "Controlador de Barricas",
    description:
      "PWA para gestionar barricas y trasiegos en una bodega, con códigos QR y registro en Google Sheets.",
    stack: ["Node.js", "Express", "PostgreSQL", "Google Sheets"],
    image: "/projects/barricas.png",
    repo: "https://github.com/leandroArias1/barricas",
  },
  {
    slug: "landing-simple",
    title: "Landing Simple",
    description:
      "Landing page simple con diseño moderno y responsive.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/landing-simple.png",
    demo: "https://landing-simple.vercel.app",
    repo: "https://github.com/leandroArias1/landing-simple",
  },
  {
    slug: "estudio-contable",
    title: "Estudio Contable",
    description:
      "Sitio institucional para estudio contable con diseño moderno.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/estudio-contable.png",
    demo: "https://estudio-contable.vercel.app",
    repo: "https://github.com/leandroArias1/estudio-contable",
  },
  {
    slug: "fitgym-landing",
    title: "FitGym Landing",
    description:
      "Landing page para gimnasio con foco en conversión.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/fitgym-landing.png",
    demo: "https://fitgym-landing.vercel.app",
    repo: "https://github.com/leandroArias1/fitgym-landing",
  },
  {
    slug: "total-service-car",
    title: "Total Service Car",
    description:
      "Aplicación web para gestionar servicios de automotores.",
    stack: ["React", "Node.js", "Tailwind"],
    image: "/projects/total-service-car.png",
    demo: "https://sistema-stock-eta.vercel.app",
    repo: "https://github.com/leandroArias1/sistema-stock",
  },
];

/**
 * Proyectos secundarios (solo para /projects)
 */
export const extraProjects: Project[] = projects.filter(
  (project) =>
    project.slug === "landing-simple" ||
    project.slug === "estudio-contable" ||
    project.slug === "fitgym-landing" ||
    project.slug === "total-service-car"
);
