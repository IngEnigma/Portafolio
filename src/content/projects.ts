import type { Project } from "@/types/project.ts"

export const projects: Project[] = [
  {
    title: "Sistema POS",
    description:
      "Aplicación de escritorio desarrollada con Angular y Electron para la gestión de ventas, inventario y control de caja. Implementa arquitectura modular, manejo de estados y persistencia local para optimizar el flujo de ventas en pequeños negocios.",
    image: "images/proyectos/proyecto-pos.webp",
    tech: ["Angular", "TypeScript", "Electron"],
    demo: "#",
    github: "#",
  },
  {
    title: "App Streaming",
    description:
      "Plataforma móvil desarrollada con Flutter y Go que permite reproducir y subir contenido en streaming. Incluye creación de salas compartidas con chat en tiempo real y sincronización de video para experiencias colaborativas.",
    image: "images/proyectos/proyecto-vintagevision.webp",
    tech: ["Flutter", "Dart", "Go", "Cloudinary"],
    demo: "#",
    github: "#",
  },
  {
    title: "Página de Torneos",
    description:
      "Aplicación web fullstack construida con Angular y NestJS para la gestión de torneos de videojuegos. Permite creación de brackets, registro de equipos y seguimiento de resultados con arquitectura basada en APIs REST.",
    image: "images/proyectos/proyecto-arenagg.webp",
    tech: ["Angular", "TypeScript", "NestJS"],
    demo: "#",
    github: "#",
  }
];