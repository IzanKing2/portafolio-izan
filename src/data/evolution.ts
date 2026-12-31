import type { Locale } from '../i18n/config';
import { mergeLocalized } from '../i18n/utils';
import v1 from '../assets/evolution/v1.jpg';
import v2 from '../assets/evolution/v2.jpg';
import v3 from '../assets/evolution/v3.jpg';
import v4 from '../assets/evolution/v4.jpg';
import v5 from '../assets/evolution/v5.jpg';
import v6 from '../assets/evolution/v6.jpg';
import v6Hero from '../assets/evolution/v6-hero.jpg';

export type StageId = 'static' | 'astro' | 'react' | 'narrative' | 'neural' | 'motion';

interface StageBase {
  /** YYYY-MM of the work, taken from the git history. */
  date: string;
  image: string;
  stack: string[];
  /** Commit that closes the stage; links to its source code. */
  commit?: string;
}

interface StageTranslations {
  titulo: string;
  cambios: string[];
  aprendido: string;
  dato: { value: string; label: string };
  alt: string;
}

export interface Stage extends StageBase, StageTranslations {
  id: StageId;
}

/** First and current hero, for the before/after slider. */
export const comparison = { before: v1, after: v6Hero };

/** Stages of this portfolio, oldest first. Captures come from building each version again. */
export const evolutionBase: Record<StageId, StageBase> = {
  static: { date: '2026-05', image: v1, stack: ['HTML5', 'CSS3', 'JavaScript'], commit: '1f9c4cca' },
  astro: { date: '2026-07', image: v2, stack: ['Astro 5', 'Tailwind CSS 4', 'TypeScript'], commit: 'db0d6242' },
  react: { date: '2026-07', image: v3, stack: ['React 19', 'Vite', 'TypeScript', 'Framer Motion', 'Vitest'] },
  narrative: { date: '2026-08', image: v4, stack: ['React 19', 'vite-react-ssg', 'i18n', 'GitHub Actions'], commit: '239e7b23' },
  neural: { date: '2026-11', image: v5, stack: ['Canvas', 'Framer Motion', 'Lighthouse', 'Claude Code'], commit: 'd4c4b7f4' },
  motion: { date: '2026-12', image: v6, stack: ['Framer Motion', 'CSS sticky', 'View Transitions', 'Agent Skills'] },
};

export const evolutionI18n: Record<Locale, Record<StageId, StageTranslations>> = {
  en: {
    static: {
      titulo: 'Plain HTML, CSS and JavaScript',
      cambios: ['Hero with a code window and a dark/light theme', 'Project filter, working contact form and scroll reveals'],
      aprendido: 'The fundamentals first: theme persistence, IntersectionObserver and responsive layout without a framework doing it for me.',
      dato: { value: '0', label: 'build dependencies' },
      alt: 'First version: greeting on the left and a code window on the right',
    },
    astro: {
      titulo: 'Spec first, with Astro',
      cambios: ['Rebuilt from scratch with content collections and Tailwind', 'Written specifications before each section'],
      aprendido: 'To write down what I am going to build before building it, and to keep content apart from presentation.',
      dato: { value: '8', label: 'specification documents' },
      alt: 'Astro version: sober dark layout with blue accents',
    },
    react: {
      titulo: 'Components with React and TypeScript',
      cambios: ['Migration to React and Vite, then from JavaScript to TypeScript', 'Black and yellow identity, custom cursor and particles', 'First automated tests and continuous integration'],
      aprendido: 'To split an interface into components and data, and to let types and tests catch my mistakes before I do.',
      dato: { value: '5', label: 'automated tests' },
      alt: 'React version: large centred headline in white and yellow with particles',
    },
    narrative: {
      titulo: 'Something to say, in two languages',
      cambios: ['Redesign around how I work, not just which tools I use', 'Spanish and English, prerendered for search engines', 'WCAG AA contrast in both themes'],
      aprendido: 'That a portfolio also has to argue its case, and that accessibility, SEO and translations are cheaper when they are part of the structure.',
      dato: { value: '21', label: 'automated tests' },
      alt: 'Version with an uppercase yellow headline and an architecture diagram',
    },
    neural: {
      titulo: 'Proof before adjectives',
      cambios: ['Brain drawn with particles on canvas', 'Between as flagship project and technical write-ups', 'Figures instead of claims in the hero'],
      aprendido: 'To measure before and after. Not hiding the headline while JavaScript loads halved the time until the main content shows.',
      dato: { value: '3.3 → 1.5 s', label: 'LCP on mobile (Lighthouse)' },
      alt: 'Version with a particle brain next to the headline and result figures',
    },
    motion: {
      titulo: 'Motion with a purpose',
      cambios: ['The brain pours into the thread that runs down the page', 'Between explained step by step as you scroll', 'Cumbre and Bitácora join the projects'],
      aprendido: 'That animating well is mostly choosing what not to animate, and that every scene needs a calm version for those who prefer less motion.',
      dato: { value: '13 → 3', label: 'dependencies with security advisories' },
      alt: 'Current version: Between walkthrough with a phone next to the steps',
    },
  },
  es: {
    static: {
      titulo: 'HTML, CSS y JavaScript sin más',
      cambios: ['Portada con una ventana de código y tema claro u oscuro', 'Filtro de proyectos, formulario de contacto real y animaciones al hacer scroll'],
      aprendido: 'Primero la base: guardar el tema, usar IntersectionObserver y adaptar el diseño sin que un framework lo hiciera por mí.',
      dato: { value: '0', label: 'dependencias de build' },
      alt: 'Primera versión: saludo a la izquierda y ventana de código a la derecha',
    },
    astro: {
      titulo: 'Primero la especificación, con Astro',
      cambios: ['Reconstruido desde cero con colecciones de contenido y Tailwind', 'Especificaciones escritas antes de cada sección'],
      aprendido: 'A escribir qué voy a construir antes de construirlo, y a separar el contenido de la presentación.',
      dato: { value: '8', label: 'documentos de especificación' },
      alt: 'Versión en Astro: diseño oscuro y sobrio con detalles en azul',
    },
    react: {
      titulo: 'Componentes con React y TypeScript',
      cambios: ['Migración a React y Vite, y después de JavaScript a TypeScript', 'Identidad negra y amarilla, cursor propio y partículas', 'Primeros tests automáticos e integración continua'],
      aprendido: 'A dividir una interfaz en componentes y datos, y a dejar que los tipos y los tests encuentren mis errores antes que yo.',
      dato: { value: '5', label: 'tests automáticos' },
      alt: 'Versión en React: titular grande y centrado en blanco y amarillo con partículas',
    },
    narrative: {
      titulo: 'Algo que contar, en dos idiomas',
      cambios: ['Rediseño en torno a cómo trabajo, no solo a qué herramientas uso', 'Español e inglés, prerenderizados para los buscadores', 'Contraste WCAG AA en los dos temas'],
      aprendido: 'Que un portafolio también tiene que argumentar, y que la accesibilidad, el SEO y las traducciones salen más baratos si forman parte de la estructura.',
      dato: { value: '21', label: 'tests automáticos' },
      alt: 'Versión con titular amarillo en mayúsculas y un diagrama de arquitectura',
    },
    neural: {
      titulo: 'Pruebas antes que adjetivos',
      cambios: ['Cerebro dibujado con partículas en canvas', 'Between como proyecto insignia y fichas técnicas', 'Cifras en lugar de afirmaciones en la portada'],
      aprendido: 'A medir antes y después. No ocultar el titular mientras carga el JavaScript redujo a la mitad el tiempo hasta ver el contenido principal.',
      dato: { value: '3,3 → 1,5 s', label: 'LCP en móvil (Lighthouse)' },
      alt: 'Versión con un cerebro de partículas junto al titular y cifras de resultados',
    },
    motion: {
      titulo: 'Movimiento con un propósito',
      cambios: ['El cerebro se deshace y fluye hacia el hilo que recorre la página', 'Between explicado paso a paso al hacer scroll', 'Cumbre y Bitácora se suman a los proyectos'],
      aprendido: 'Que animar bien es sobre todo elegir qué no animar, y que cada escena necesita una versión tranquila para quien prefiere menos movimiento.',
      dato: { value: '13 → 3', label: 'dependencias con avisos de seguridad' },
      alt: 'Versión actual: recorrido por Between con un móvil junto a los pasos',
    },
  },
};

export function getEvolution(locale: Locale): Stage[] {
  return mergeLocalized(evolutionBase, evolutionI18n, locale);
}
