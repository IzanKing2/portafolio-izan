import type { Locale } from '../i18n/config';
import { mergeLocalized } from '../i18n/utils';
import betweengamePreview from '../assets/betweengame-preview.png';

export type PreviewVariant = 'grid' | 'list' | 'api' | 'mobile';

export type ProjectId = 'betweengame' | 'saborsemanal' | 'geekzone';

interface ProjectBase {
  stack: string[];
  github?: string;
  destacado: boolean;
  imagen?: string;
  demo?: string;
  /** Shape of the generated preview shown on the card. */
  preview: PreviewVariant;
  /** Text rendered in the mock browser address bar. */
  addressBar: string;
}

interface ProjectTranslations {
  titulo: string;
  subtitulo: string;
  descripcion: string;
}

export interface Project extends ProjectBase, ProjectTranslations {
  id: ProjectId;
}

export const projectsBase: Record<ProjectId, ProjectBase> = {
  betweengame: {
    stack: ['React', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Stripe', 'PWA'],
    demo: 'https://betweengame.com',
    destacado: true,
    imagen: betweengamePreview,
    preview: 'mobile',
    addressBar: 'betweengame.com',
  },
  saborsemanal: {
    stack: ['React', 'Next.js', 'Supabase', 'PostgreSQL', 'TailwindCSS', 'PWA'],
    github: 'https://github.com/IzanKing2/saborsemanal',
    destacado: true,
    preview: 'grid',
    addressBar: 'github.com/IzanKing2/saborsemanal',
  },
  geekzone: {
    stack: ['Laravel', 'PHP', 'MySQL', 'Docker', 'Nginx', 'JWT', 'Swagger'],
    github: 'https://github.com/IzanKing2/geekzone-ecommerce',
    destacado: false,
    preview: 'grid',
    addressBar: 'geekzone.local',
  },
};

/**
 * Filters shown above the project grid. A project matches a filter when any
 * of its stack items is listed in `match`; filters with no matches are hidden.
 */
export interface ProjectFilter {
  id: string;
  label: string;
  match: string[];
}

export const projectFilters: ProjectFilter[] = [
  { id: 'react', label: 'React', match: ['React', 'Next.js'] },
  { id: 'laravel', label: 'Laravel', match: ['Laravel'] },
  { id: 'java', label: 'Java', match: ['Java', 'Spring Boot'] },
];

export function matchesFilter(project: { stack: string[] }, filter: ProjectFilter): boolean {
  return project.stack.some((item) => filter.match.includes(item));
}

export const projectsI18n: Record<Locale, Record<ProjectId, ProjectTranslations>> = {
  en: {
    betweengame: {
      titulo: 'Between',
      subtitulo: 'Private game for couples — live product',
      descripcion:
        'A complete product designed, built and shipped solo: a PWA with challenges, daily and weekly missions, real-time and long-distance minigames, streaks and achievements. Privacy is structural — per-couple isolation with Row Level Security and consent enforced in the content-selection engine — backed by 800+ unit tests and 190 SQL migrations. Live with real users.',
    },
    saborsemanal: {
      titulo: 'SaborSemanal',
      subtitulo: 'Weekly meal planner',
      descripcion:
        'A PWA to plan the week of meals: recipes with allergens and portions, an automatic shopping list and offline mode. Business logic lives in transactional PostgreSQL RPCs with RLS and pgTAP tests. Built on a stack outside my formal training — spec-driven from the first line.',
    },
    geekzone: {
      titulo: 'GeekZone',
      subtitulo: 'E-commerce platform',
      descripcion:
        'Intermodular 2nd-year DAW project built by a team of three, then extended solo: a collectibles store with catalog, cart, favorites, orders with stock control and an admin panel, on a JWT REST API documented with Swagger. I audited and hardened it (server-side admin protection and reCAPTCHA, XSS fixes, 62 → 0 dependency advisories) and backed it with 98 tests and CI.',
    },
  },
  es: {
    betweengame: {
      titulo: 'Between',
      subtitulo: 'Juego privado para parejas — producto en producción',
      descripcion:
        'Producto completo diseñado, construido y desplegado en solitario: una PWA con retos, misiones diarias y semanales, minijuegos en tiempo real y a distancia, rachas y logros. La privacidad es estructural — aislamiento por pareja con Row Level Security y consentimiento aplicado en el motor de selección de contenido — respaldada por más de 800 tests unitarios y 190 migraciones SQL. En producción con usuarios reales.',
    },
    saborsemanal: {
      titulo: 'SaborSemanal',
      subtitulo: 'Planificador semanal de comidas',
      descripcion:
        'PWA para planificar la semana de comidas: recetas con alérgenos y porciones, lista de la compra automática y modo offline. La lógica vive en RPC transaccionales de PostgreSQL con RLS y tests pgTAP. Construido sobre un stack ajeno a mi formación — guiado por especificación desde la primera línea.',
    },
    geekzone: {
      titulo: 'GeekZone',
      subtitulo: 'Plataforma de e-commerce',
      descripcion:
        'Proyecto intermodular de 2º DAW hecho en un equipo de tres y ampliado después en solitario: tienda de coleccionables con catálogo, carrito, favoritos, pedidos con control de stock y panel de administración, sobre una API REST con JWT documentada con Swagger. Lo audité y reforcé (protección del admin y reCAPTCHA en el servidor, arreglos de XSS, de 62 a 0 avisos en dependencias) y lo respaldé con 98 tests y CI.',
    },
  },
};

export function getProjects(locale: Locale): Project[] {
  return mergeLocalized(projectsBase, projectsI18n, locale);
}
