import type { Locale } from '../i18n/config';
import { mergeLocalized } from '../i18n/utils';
import { betweenMedia, type ProjectMedia } from './betweenMedia';
import { bitacoraMedia, cumbreMedia } from './localAppsMedia';

/** Order here is the order on the technical write-ups page. */
export type ProjectDetailId =
  | 'betweengame'
  | 'gesticab'
  | 'saborsemanal'
  | 'cumbre'
  | 'bitacora'
  | 'geekzone';

export type ProjectKind = 'product' | 'professional' | 'academic';

interface ProjectDetailBase {
  kind: ProjectKind;
  stack: string[];
  demo?: string;
  github?: string;
  /** Real captures shown on the write-up (videos first, then stills). */
  media?: ProjectMedia;
  /** Show the architecture diagram of Between. */
  architecture?: boolean;
  /** One-page PDF data sheet per locale, served from public/. */
  pdf?: Record<Locale, string>;
}

interface Metric {
  value: string;
  label: string;
}

interface Decision {
  title: string;
  text: string;
}

interface ProjectDetailTranslations {
  titulo: string;
  subtitulo: string;
  resumen: string;
  rol: string;
  /** The problem the project had to solve. */
  reto?: string;
  /** One caption per media item, videos first then gallery. */
  mediaCaptions?: string[];
  metricas: Metric[];
  decisiones: Decision[];
  calidad: string[];
}

export interface ProjectDetail extends ProjectDetailBase, ProjectDetailTranslations {
  id: ProjectDetailId;
}

export const projectDetailsBase: Record<ProjectDetailId, ProjectDetailBase> = {
  betweengame: {
    kind: 'product',
    demo: 'https://betweengame.com',
    media: betweenMedia,
    architecture: true,
    pdf: { es: '/ficha-between-es.pdf', en: '/ficha-between-en.pdf' },
    stack: [
      'Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'shadcn/ui', 'Supabase', 'PostgreSQL', 'RLS',
      'pg_cron', 'Edge Functions', 'Web Push', 'PWA', 'Stripe', 'Vitest', 'Playwright', 'Vercel',
    ],
  },
  gesticab: {
    kind: 'professional',
    stack: ['PHP 8.3', 'Laravel 13', 'Vue', 'MySQL 8.0', 'PHPUnit 12', 'GitHub Actions', 'Docker'],
  },
  saborsemanal: {
    kind: 'product',
    demo: 'https://saborsemanal.vercel.app/',
    stack: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'pgTAP', 'PWA'],
  },
  cumbre: {
    kind: 'product',
    github: 'https://github.com/IzanKing2/cumbre-app',
    media: cumbreMedia,
    stack: ['JavaScript', 'Python', 'HTML5', 'CSS3', 'Markdown', 'Node Test Runner'],
  },
  bitacora: {
    kind: 'product',
    github: 'https://github.com/IzanKing2/bitacora',
    media: bitacoraMedia,
    stack: ['JavaScript', 'Python', 'HTML5', 'CSS3', 'Markdown'],
  },
  geekzone: {
    kind: 'academic',
    github: 'https://github.com/IzanKing2/geekzone-ecommerce',
    stack: ['Laravel', 'PHP 8.2', 'MySQL 8.0', 'JWT', 'Blade', 'JavaScript', 'Nginx', 'Docker', 'Swagger'],
  },
};

export const projectDetailsI18n: Record<Locale, Record<ProjectDetailId, ProjectDetailTranslations>> = {
  es: {
    betweengame: {
      titulo: 'Between',
      subtitulo: 'Juego privado para parejas — producto en producción',
      resumen:
        'Juego privado y persistente para parejas, instalable como PWA: retos, misiones diarias y semanales, minijuegos en tiempo real y a distancia, partidas asíncronas, recompensas, logros y rachas. Está en producción con usuarios reales.',
      rol: 'Autor único de todo el producto: especificación, diseño, código, despliegue, aspectos legales y marketing.',
      reto: 'Que dos personas jueguen a algo íntimo en sus móviles sin que ninguna pueda ver lo que la otra no quiere compartir: el consentimiento tenía que ser una regla del sistema y no un aviso, y todo tenía que sentirse sincronizado en tiempo real, también con la app en segundo plano.',
      mediaCaptions: ['La ruleta, sincronizada en tiempo real entre los dos móviles', 'Modo Noche: un arco guiado con un pacto privado por partida', 'La ruleta con sus categorías y el nivel de intensidad', 'Límites de consentimiento privados: sí, quizás o no', 'La pregunta del día', 'Misiones diarias, semanales y secretas', 'La Bóveda: recompensas y meta compartida'],
      metricas: [
        { value: '800+', label: 'tests unitarios' },
        { value: '25', label: 'tests e2e' },
        { value: '190', label: 'migraciones SQL' },
        { value: '13', label: 'ADRs' },
      ],
      decisiones: [
        {
          title: 'Privacidad y consentimiento como reglas estructurales',
          text: 'Cada pareja es un espacio aislado con Row Level Security en todas las tablas. Los límites de cada persona se aplican en el motor de selección de contenido y nunca se revelan a la otra.',
        },
        {
          title: 'Lógica de negocio en PostgreSQL',
          text: 'Funciones security definer, triggers y tareas pg_cron para misiones, cofres semanales, economía de puntos, rachas y recordatorios.',
        },
        {
          title: 'Tiempo real y partidas asíncronas',
          text: 'Supabase Realtime sincroniza los dos móviles, y las partidas «sin prisa» funcionan de forma asíncrona.',
        },
        {
          title: 'Azar validado en el servidor',
          text: 'La ruleta y las rondas se deciden o validan en funciones SQL que bloquean la fila y comprueban turno, fase y pareja, así que una acción duplicada o simultánea no corrompe la partida.',
        },
        {
          title: 'Bilingüe de verdad',
          text: 'App, contenido, avisos y correos siguen el idioma de cada persona. El contenido en SQL lleva su versión en inglés en la misma migración y un test falla si las claves de los dos idiomas difieren.',
        },
        {
          title: 'Notificaciones sin filtrar datos',
          text: 'Web Push y email mediante Edge Functions (Deno), con texto genérico en la pantalla de bloqueo y deduplicado.',
        },
        {
          title: 'Motor de juego separado del contenido',
          text: 'El catálogo de retos, por niveles de intensidad, tiene esquema propio: no hay texto hardcodeado en la lógica.',
        },
        {
          title: 'Pagos con un único punto de control',
          text: 'Planes opcionales con Stripe (Checkout y Billing Portal) detrás de un único punto de control de acceso.',
        },
        {
          title: 'Cumplimiento RGPD / LOPDGDD',
          text: 'Registro de tratamientos, evaluación de impacto (DPIA) y protocolo de brechas.',
        },
      ],
      calidad: [
        'Más de 800 tests unitarios con Vitest y 25 tests e2e con Playwright.',
        '55 scripts de integración SQL que prueban RLS actuando como cada miembro de la pareja y como un extraño.',
        'Spec de producto de más de 100 secciones, 26 specs técnicas por servicio y 13 ADRs para las decisiones transversales.',
      ],
    },
    gesticab: {
      titulo: 'GestiCAB V4',
      subtitulo: 'Plataforma multi-tenant de inscripciones y aforo — Servibyte S.L.',
      resumen:
        'Plataforma multi-tenant de inscripciones y control de aforo de eventos municipales. Se refactoriza hacia una arquitectura desacoplada con DTOs y servicios de dominio, y se lleva de PHP 7.4 y Laravel 7 (ambos sin soporte) a PHP 8.3 y Laravel 13.',
      rol: 'Desarrollador web en el equipo de Servibyte S.L. (Beca Cataliza, de junio a diciembre de 2026). Rediseñé la plataforma a la nueva versión, erradiqué los god controllers, depuré el código, creé tests y añadí funcionalidades nuevas. También hice la actualización de PHP 7.4 a 8.3 y de Laravel 7 a 13.',
      metricas: [
        { value: '189', label: 'tests automáticos' },
        { value: '601', label: 'verificaciones' },
        { value: '31 → 0', label: 'avisos de seguridad' },
        { value: '62', label: 'migraciones' },
      ],
      decisiones: [
        {
          title: 'Actualización por fases con la suite en verde',
          text: 'Primero PHP 8.3 manteniendo Laravel 7 y después Laravel 7 → 13 en seis pasos, uno por versión, cada uno en su commit y con la suite completa en verde.',
        },
        {
          title: 'Regresión contra una copia de la base de datos',
          text: 'En cada paso, además de los tests, comparé las respuestas con las de Laravel 7 sobre una copia de la base de datos de trabajo: mismas respuestas salvo el nuevo visor de logs y ningún error 5xx.',
        },
        {
          title: 'Problemas que solo salían al migrar',
          text: 'Se destaparon 9 problemas que habrían llegado a producción sin error al desplegar: rutas duplicadas que desviaban 8 enlaces y formularios, una caché de permisos que daba error 500 tras desplegar y una restricción de plazas que se perdía en SQLite.',
        },
        {
          title: 'Control de concurrencia',
          text: 'Bloqueos pesimistas (lockForUpdate) y un servicio de heartbeat lock para proteger el aforo de cada evento.',
        },
        {
          title: 'Seguridad por capas',
          text: 'CSP con nonces dinámicos, HSTS y autorización RBAC con más de 20 middlewares. Los avisos de seguridad de Composer bajaron de 31 en 10 paquetes a 0.',
        },
        {
          title: 'Arquitectura desacoplada',
          text: 'Erradiqué los god controllers: la lógica vive en servicios de dominio y los DTOs fijan los contratos, en lugar de estar repartida por controladores y modelos.',
        },
        {
          title: 'Rediseño y funcionalidades nuevas',
          text: 'Rediseño de la interfaz a la nueva versión y funcionalidades nuevas, como la exportación a Excel y la creación de plantillas, entre otras.',
        },
        {
          title: 'Despliegue con vuelta atrás',
          text: 'Imagen Docker con php:8.3-apache y plan de despliegue con copia de la base de datos y la imagen anterior etiquetada para poder volver atrás.',
        },
      ],
      calidad: [
        '189 tests con 601 verificaciones en verde (13 nuevos durante la migración), y las 62 migraciones probadas desde cero sobre MySQL.',
        'Depuración del código heredado y creación de tests.',
        'CI/CD con GitHub Actions sobre MySQL y SQLite.',
        'Estado: migración terminada y verificada en local; pendiente de probar con datos reales en un servidor de pruebas y de desplegar.',
      ],
    },
    saborsemanal: {
      titulo: 'SaborSemanal',
      subtitulo: 'Planificador semanal de comidas',
      resumen:
        'PWA de planificación semanal de comidas: recetas con alérgenos y porciones, lista de la compra automática y modo offline.',
      rol: 'Proyecto personal en solitario, hecho sobre un stack ajeno a mi formación (Next.js y Supabase) y guiado por especificación desde la primera línea.',
      metricas: [],
      decisiones: [
        {
          title: 'Operaciones atómicas con RPC',
          text: 'Las operaciones que tocan varias tablas se exponen como funciones RPC transaccionales de PostgreSQL.',
        },
        {
          title: 'Seguridad a nivel de fila',
          text: 'Row Level Security para que cada persona solo acceda a sus propios datos.',
        },
        {
          title: 'Uso sin conexión',
          text: 'Al ser una PWA con modo offline, el plan semanal sigue disponible sin red.',
        },
      ],
      calidad: ['Tests de base de datos con pgTAP.'],
    },
    cumbre: {
      titulo: 'Cumbre',
      subtitulo: 'Finanzas personales como una expedición',
      resumen:
        'Aplicación local para seguir un plan de dinero y de vida: gastos e ingresos, metas, cierre de mes, simulación a futuro, inversiones y diario. Cada paso suma metros de altura.',
      rol: 'Proyecto personal en solitario, publicado con licencia MIT.',
      mediaCaptions: ['Inicio: el fondo de emergencia como una montaña (datos de demostración)', 'Rutas de Dinero, Carrera y Hogar', 'El plan: metas y reparto mensual'],
      metricas: [
        { value: '49', label: 'tests de la lógica' },
        { value: '0', label: 'dependencias' },
      ],
      decisiones: [
        {
          title: 'Los datos son tuyos',
          text: 'Todo se guarda en ficheros Markdown con formato documentado, y al guardar quedan tres copias recientes. El servidor solo escucha en 127.0.0.1.',
        },
        {
          title: 'Apuntar en una frase',
          text: '«30 gasolina» o «cobré 1.480 ayer»: la app interpreta el texto y enseña lo que ha entendido antes de guardar.',
        },
        {
          title: 'Lógica separada de las vistas',
          text: 'Las reglas viven en un único módulo que se prueba sin navegador; las vistas solo pintan.',
        },
        {
          title: 'Informa, no opera',
          text: 'Sigue precios y avisa de los límites que marcas, pero nunca compra ni vende.',
        },
      ],
      calidad: [
        '49 tests de la lógica con el ejecutor de Node, más pruebas en Python de los avisos y los precios.',
        'Modo demo con datos inventados sobre una copia temporal, para probarla sin tocar nada.',
        'Estado: probada en Windows; todavía no se puede usar desde el móvil.',
      ],
    },
    bitacora: {
      titulo: 'Bitácora',
      subtitulo: 'Agenda personal local en texto plano',
      resumen:
        'Tareas, tablero, calendario, vacaciones, planificación semanal, diario, notas de reuniones y estadísticas en una sola página, sin cuentas y sin nube.',
      rol: 'Proyecto personal en solitario, publicado con licencia MIT. Su servidor fue la base del de Cumbre.',
      mediaCaptions: ['La vista Hoy en tema oscuro (datos de demostración)', 'Tablero kanban', 'Calendario con festivos y vacaciones'],
      metricas: [
        { value: '9', label: 'vistas' },
        { value: '0', label: 'dependencias' },
      ],
      decisiones: [
        {
          title: 'Markdown como base de datos',
          text: 'Los ficheros se leen, se editan a mano y se versionan sin la app. El formato exacto está documentado.',
        },
        {
          title: 'Escritura segura',
          text: 'Escritura atómica con copias .bak, para que un corte a mitad no estropee los datos.',
        },
        {
          title: 'Pensada para el teclado',
          text: 'Captura rápida con Q y paleta de comandos con Ctrl+K.',
        },
      ],
      calidad: [
        'Modo demo que trabaja sobre una copia temporal.',
        'Estado: en uso, todavía sin tests automáticos.',
      ],
    },
    geekzone: {
      titulo: 'GeekZone',
      subtitulo: 'Plataforma de e-commerce',
      resumen:
        'E-commerce de coleccionables de Marvel, Stray Kids y fútbol, con catálogo, carrito, favoritos y panel de administración, respaldado por una API REST documentada.',
      rol: 'Proyecto intermodular de 2º DAW (curso 2025/2026) hecho en un equipo de tres personas.',
      metricas: [],
      decisiones: [
        {
          title: 'API REST con autenticación JWT',
          text: 'Autenticación con JWT mediante php-open-source-saver/jwt-auth.',
        },
        {
          title: 'API documentada',
          text: 'Documentación interactiva con Swagger UI generada con l5-swagger.',
        },
        {
          title: 'Entorno reproducible',
          text: 'Docker Compose con Nginx, PHP 8.2 y MySQL 8.0 para levantar el proyecto con un comando.',
        },
        {
          title: 'Seguridad adicional',
          text: 'Google reCAPTCHA v2 en el login y el registro.',
        },
      ],
      calidad: [
        'Documentación completa: memoria del proyecto, diagrama E/R, diagrama UML de clases y script SQL de la base de datos.',
      ],
    },
  },
  en: {
    betweengame: {
      titulo: 'Between',
      subtitulo: 'Private game for couples — live product',
      resumen:
        'A private, persistent game for couples, installable as a PWA: challenges, daily and weekly missions, real-time and long-distance minigames, asynchronous matches, rewards, achievements and streaks. Live with real users.',
      rol: 'Sole author of the whole product: specification, design, code, deployment, legal and marketing.',
      reto: 'Let two people play something intimate on their phones without either seeing what the other does not want to share: consent had to be a rule of the system, not a notice, and everything had to feel synchronised in real time, even with the app in the background.',
      mediaCaptions: ['The roulette, synchronised in real time across both phones', 'Night Mode: a guided arc with a private pact per game', 'The roulette with its categories and intensity level', 'Private consent limits: yes, maybe or no', 'The daily question', 'Daily, weekly and secret missions', 'The Vault: rewards and a shared goal'],
      metricas: [
        { value: '800+', label: 'unit tests' },
        { value: '25', label: 'e2e tests' },
        { value: '190', label: 'SQL migrations' },
        { value: '13', label: 'ADRs' },
      ],
      decisiones: [
        {
          title: 'Privacy and consent as structural rules',
          text: "Every couple is an isolated space with Row Level Security on all tables. Each person's limits are applied in the content-selection engine and never revealed to the other.",
        },
        {
          title: 'Business logic in PostgreSQL',
          text: 'security definer functions, triggers and pg_cron jobs for missions, weekly chests, the points economy, streaks and reminders.',
        },
        {
          title: 'Real time and asynchronous matches',
          text: 'Supabase Realtime keeps both phones in sync, and "no rush" matches work asynchronously.',
        },
        {
          title: 'Randomness validated on the server',
          text: 'The roulette and the rounds are decided or validated in SQL functions that lock the row and check turn, phase and couple, so a duplicate or simultaneous action cannot corrupt a game.',
        },
        {
          title: 'Truly bilingual',
          text: "App, content, notifications and emails follow each person's language. SQL content ships its English version in the same migration and a test fails if the keys of the two languages differ.",
        },
        {
          title: 'Notifications that do not leak data',
          text: 'Web Push and email through Edge Functions (Deno), with generic text on the lock screen and deduplication.',
        },
        {
          title: 'Game engine separated from content',
          text: 'The challenge catalog, organised by intensity levels, has its own schema: no hardcoded text in the logic.',
        },
        {
          title: 'Payments behind a single control point',
          text: 'Optional plans with Stripe (Checkout and Billing Portal) behind a single access-control point.',
        },
        {
          title: 'GDPR / LOPDGDD compliance',
          text: 'Record of processing activities, data protection impact assessment (DPIA) and breach protocol.',
        },
      ],
      calidad: [
        '800+ unit tests with Vitest and 25 e2e tests with Playwright.',
        '55 SQL integration scripts that test RLS acting as each member of the couple and as a stranger.',
        'A 100+ section product spec, 26 technical specs per service and 13 ADRs for cross-cutting decisions.',
      ],
    },
    gesticab: {
      titulo: 'GestiCAB V4',
      subtitulo: 'Multi-tenant registration and capacity platform — Servibyte S.L.',
      resumen:
        'A multi-tenant platform for registration and capacity control of municipal events. It is being refactored towards a decoupled architecture with DTOs and domain services, and moved from PHP 7.4 and Laravel 7 (both unsupported) to PHP 8.3 and Laravel 13.',
      rol: 'Web developer on the Servibyte S.L. team (Cataliza Scholarship, June to December 2026). I redesigned the platform for the new version, eradicated the god controllers, debugged the code, wrote tests and added new features. I also did the upgrade from PHP 7.4 to 8.3 and from Laravel 7 to 13.',
      metricas: [
        { value: '189', label: 'automated tests' },
        { value: '601', label: 'assertions' },
        { value: '31 → 0', label: 'security advisories' },
        { value: '62', label: 'migrations' },
      ],
      decisiones: [
        {
          title: 'Phased upgrade with the suite green',
          text: 'PHP 8.3 first while staying on Laravel 7, then Laravel 7 → 13 in six steps, one per version, each in its own commit with the full suite green.',
        },
        {
          title: 'Regression against a copy of the database',
          text: 'At every step, besides the tests, I compared responses with Laravel 7 on a copy of the working database: same responses except the new log viewer, and no 5xx errors.',
        },
        {
          title: 'Problems that only showed up while migrating',
          text: 'Nine problems surfaced that would have reached production without any error at deploy time: duplicated routes that sent 8 links and forms elsewhere, a permissions cache that returned 500 right after deploying, and a seat restriction that was lost on SQLite.',
        },
        {
          title: 'Concurrency control',
          text: "Pessimistic locks (lockForUpdate) and a heartbeat-lock service to protect each event's capacity.",
        },
        {
          title: 'Layered security',
          text: 'CSP with dynamic nonces, HSTS and RBAC authorisation with 20+ middlewares. Composer security advisories went from 31 across 10 packages to 0.',
        },
        {
          title: 'Decoupled architecture',
          text: 'I eradicated the god controllers: logic lives in domain services and DTOs set the contracts, instead of being scattered across controllers and models.',
        },
        {
          title: 'Redesign and new features',
          text: 'Interface redesigned for the new version, plus new features such as Excel export and template creation, among others.',
        },
        {
          title: 'Deployment with a way back',
          text: 'A php:8.3-apache Docker image and a rollout plan with a database backup and the previous image tagged so it can be rolled back.',
        },
      ],
      calidad: [
        '189 tests with 601 assertions green (13 new during the migration), and all 62 migrations tested from scratch on MySQL.',
        'Debugging of the legacy code and creation of tests.',
        'CI/CD with GitHub Actions on MySQL and SQLite.',
        'Status: migration finished and verified locally; still to be tested with real data on a staging server and deployed.',
      ],
    },
    saborsemanal: {
      titulo: 'SaborSemanal',
      subtitulo: 'Weekly meal planner',
      resumen:
        'A PWA for weekly meal planning: recipes with allergens and portions, an automatic shopping list and offline mode.',
      rol: 'Solo personal project, built on a stack outside my formal training (Next.js and Supabase) and spec-driven from the first line.',
      metricas: [],
      decisiones: [
        {
          title: 'Atomic operations with RPC',
          text: 'Operations that touch several tables are exposed as transactional PostgreSQL RPC functions.',
        },
        {
          title: 'Row-level security',
          text: 'Row Level Security so each person can only reach their own data.',
        },
        {
          title: 'Offline use',
          text: 'As a PWA with offline mode, the weekly plan stays available without a connection.',
        },
      ],
      calidad: ['Database tests with pgTAP.'],
    },
    cumbre: {
      titulo: 'Cumbre',
      subtitulo: 'Personal finance as an expedition',
      resumen:
        'A local app to follow a money and life plan: expenses and income, goals, month closing, future simulation, investments and a journal. Every step adds metres of altitude.',
      rol: 'Solo personal project, released under the MIT licence.',
      mediaCaptions: ['Home: the emergency fund as a mountain (demo data)', 'Money, Career and Home routes', 'The plan: goals and monthly split'],
      metricas: [
        { value: '49', label: 'logic tests' },
        { value: '0', label: 'dependencies' },
      ],
      decisiones: [
        {
          title: 'Your data stays yours',
          text: 'Everything is stored in Markdown files with a documented format, and each save keeps three recent copies. The server only listens on 127.0.0.1.',
        },
        {
          title: 'Log it in one sentence',
          text: '"30 petrol" or "got paid 1,480 yesterday" (in Spanish): the app parses the text and shows what it understood before saving.',
        },
        {
          title: 'Logic separated from views',
          text: 'The rules live in a single module tested without a browser; views only render.',
        },
        {
          title: 'It informs, it never trades',
          text: 'It tracks prices and warns about the limits you set, but never buys or sells.',
        },
      ],
      calidad: [
        '49 logic tests on the Node test runner, plus Python tests for alerts and prices.',
        'Demo mode with made-up data on a temporary copy, so it can be tried without touching anything.',
        'Status: tested on Windows; not usable from a phone yet.',
      ],
    },
    bitacora: {
      titulo: 'Bitácora',
      subtitulo: 'Local, plain-text personal planner',
      resumen:
        'Tasks, board, calendar, holidays, weekly planning, journal, meeting notes and statistics on a single page, with no accounts and no cloud.',
      rol: "Solo personal project, released under the MIT licence. Its server was the starting point for Cumbre's.",
      mediaCaptions: ['The Today view in the dark theme (demo data)', 'Kanban board', 'Calendar with public holidays and time off'],
      metricas: [
        { value: '9', label: 'views' },
        { value: '0', label: 'dependencies' },
      ],
      decisiones: [
        {
          title: 'Markdown as the database',
          text: 'Files can be read, edited by hand and versioned without the app. The exact format is documented.',
        },
        {
          title: 'Safe writes',
          text: 'Atomic writes with .bak copies, so an interruption halfway does not damage the data.',
        },
        {
          title: 'Built for the keyboard',
          text: 'Quick capture with Q and a command palette with Ctrl+K.',
        },
      ],
      calidad: [
        'Demo mode that works on a temporary copy.',
        'Status: in use, no automated tests yet.',
      ],
    },
    geekzone: {
      titulo: 'GeekZone',
      subtitulo: 'E-commerce platform',
      resumen:
        'A collectibles e-commerce site for Marvel, Stray Kids and football, with catalog, cart, favorites and an admin panel, backed by a documented REST API.',
      rol: 'Intermodular 2nd-year DAW project (2025/2026 course) built by a team of three.',
      metricas: [],
      decisiones: [
        {
          title: 'REST API with JWT authentication',
          text: 'JWT authentication through php-open-source-saver/jwt-auth.',
        },
        {
          title: 'Documented API',
          text: 'Interactive documentation with Swagger UI generated with l5-swagger.',
        },
        {
          title: 'Reproducible environment',
          text: 'Docker Compose with Nginx, PHP 8.2 and MySQL 8.0 to bring the project up with one command.',
        },
        {
          title: 'Extra security',
          text: 'Google reCAPTCHA v2 on login and registration.',
        },
      ],
      calidad: ['Full documentation: project report, E/R diagram, UML class diagram and database SQL script.'],
    },
  },
};

export function getProjectDetails(locale: Locale): ProjectDetail[] {
  return mergeLocalized(projectDetailsBase, projectDetailsI18n, locale);
}
