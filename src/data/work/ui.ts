import type { Localized } from './types';

/** Shared labels of the work section and the case pages. */
export const workUi = {
  sectionLead: {
    en: 'A selection of products and client projects, from business operations to a private home assistant.',
    es: 'Una selección de productos propios y proyectos para clientes, desde operaciones de negocio hasta un asistente privado para el hogar.',
  },
  viewCase: { en: 'Read the case', es: 'Ver el caso' },
  back: { en: 'Selected work', es: 'Trabajo seleccionado' },
  backProjects: { en: 'More projects', es: 'Más proyectos' },
  overviewLabel: { en: 'Overview', es: 'Resumen' },
  solvesLabel: { en: 'What it solves', es: 'Qué resuelve' },
  agentsLabel: { en: 'AI agents', es: 'Agentes de IA' },
  engineeringLabel: { en: 'Engineering', es: 'Ingeniería' },
  galleryLabel: { en: 'Screens', es: 'Pantallas' },
  stackLabel: { en: 'Stack', es: 'Stack' },
  stackTitle: { en: 'Built with', es: 'Hecho con' },
  architectureLabel: { en: 'Architecture, top to bottom', es: 'Arquitectura, de arriba abajo' },
  metricsLabel: { en: 'Key numbers', es: 'Cifras clave' },
  next: { en: 'Next project', es: 'Siguiente proyecto' },
} as const satisfies Record<string, Localized<string>>;
