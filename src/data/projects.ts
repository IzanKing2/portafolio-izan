import type { Locale } from '../i18n/config';
import { mergeLocalized } from '../i18n/utils';
import betweengamePreview from '../assets/betweengame-preview.png';
import cumbrePreview from '../assets/projects/cumbre-inicio.png';
import bitacoraPreview from '../assets/projects/bitacora-hoy.png';

export type PreviewVariant = 'grid' | 'list' | 'api' | 'mobile';

export type ProjectId = 'betweengame' | 'saborsemanal' | 'cumbre' | 'bitacora' | 'geekzone';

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
    demo: 'https://saborsemanal.vercel.app/',
    destacado: true,
    preview: 'grid',
    addressBar: 'saborsemanal.vercel.app',
  },
  cumbre: {
    stack: ['JavaScript', 'Python', 'Markdown', 'Node Test Runner'],
    github: 'https://github.com/IzanKing2/cumbre-app',
    destacado: false,
    imagen: cumbrePreview,
    preview: 'list',
    addressBar: 'localhost:8770',
  },
  bitacora: {
    stack: ['JavaScript', 'Python', 'Markdown', 'CSS'],
    github: 'https://github.com/IzanKing2/bitacora',
    destacado: false,
    imagen: bitacoraPreview,
    preview: 'list',
    addressBar: 'localhost:8765',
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
  { id: 'python', label: 'Python', match: ['Python'] },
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
    cumbre: {
      titulo: 'Cumbre',
      subtitulo: 'Personal finance as an expedition',
      descripcion:
        'A local app that turns saving into a climb: log expenses in one sentence, set goals, close each month and watch your altitude grow. No accounts, no bank connection and no dependencies: plain JavaScript and Python over Markdown files you can open yourself.',
    },
    bitacora: {
      titulo: 'Bitácora',
      subtitulo: 'Local, plain-text personal planner',
      descripcion:
        'Tasks, kanban, calendar, journal and meeting notes on a single page. Everything is Markdown on your own machine, with quick capture, a command palette and a server that only listens on localhost. Runs on Python alone, with nothing to install.',
    },
    geekzone: {
      titulo: 'GeekZone',
      subtitulo: 'E-commerce platform',
      descripcion:
        'Intermodular 2nd-year DAW project built by a team of three: a collectibles marketplace with catalog, cart, favorites and an admin panel, backed by a JWT REST API documented with Swagger, reCAPTCHA, and a Docker + Nginx setup.',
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
    cumbre: {
      titulo: 'Cumbre',
      subtitulo: 'Finanzas personales como una expedición',
      descripcion:
        'App local que convierte el ahorro en una subida: apuntas gastos en una frase, te pones metas, cierras cada mes y ves cuánta altura ganas. Sin cuentas, sin conectar el banco y sin dependencias: JavaScript y Python sobre ficheros Markdown que puedes abrir tú.',
    },
    bitacora: {
      titulo: 'Bitácora',
      subtitulo: 'Agenda personal local en texto plano',
      descripcion:
        'Tareas, tablero kanban, calendario, diario y notas de reuniones en una sola página. Todo es Markdown en tu equipo, con captura rápida, paleta de comandos y un servidor que solo escucha en localhost. Funciona solo con Python, sin instalar nada más.',
    },
    geekzone: {
      titulo: 'GeekZone',
      subtitulo: 'Plataforma de e-commerce',
      descripcion:
        'Proyecto intermodular de 2º DAW hecho en un equipo de tres: marketplace de coleccionables con catálogo, carrito, favoritos y panel de administración, respaldado por una API REST con JWT documentada con Swagger, reCAPTCHA y un entorno Docker + Nginx.',
    },
  },
};

export function getProjects(locale: Locale): Project[] {
  return mergeLocalized(projectsBase, projectsI18n, locale);
}
