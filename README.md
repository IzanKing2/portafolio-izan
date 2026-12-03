<div align="center">

<img src="docs/readme/banner.svg" alt="Izan Carlo Celis: construyo productos web completos y los llevo a producción" width="100%"/>

<br/>

**Mi portfolio es también una pieza de ingeniería: bilingüe, prerenderizado, con tests y una ficha técnica por proyecto.**

<br/>

[![Ver el portfolio](https://img.shields.io/badge/🌐_Ver_el_portfolio-portafolio--izan.vercel.app-f5c400?style=for-the-badge&labelColor=0a0a0c)](https://portafolio-izan.vercel.app)
[![Fichas técnicas](https://img.shields.io/badge/📄_Fichas_técnicas-ES_/_EN-0d0d11?style=for-the-badge&labelColor=f5c400&color=0d0d11)](https://portafolio-izan.vercel.app/es/projects)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-izan--celis--afonso-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/izan-celis-afonso/)

![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white)
![SSG](https://img.shields.io/badge/SSG-vite--react--ssg-f5c400?style=flat-square&labelColor=0a0a0c)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055ff?style=flat-square&logo=framer&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6e9f18?style=flat-square&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2ead33?style=flat-square&logo=playwright&logoColor=white)
![CI](https://img.shields.io/badge/CI-GitHub_Actions-2088ff?style=flat-square&logo=githubactions&logoColor=white)
![ES / EN](https://img.shields.io/badge/ES_%2F_EN-bilingüe-475569?style=flat-square)

<br/>

<img src="docs/readme/hero.png" alt="Portada del portfolio: Construyo productos web completos y los llevo a producción" width="100%"/>

<img src="docs/readme/divider.svg" alt="" width="100%"/>

</div>

## ✨ Qué es

Este repositorio es el código del portfolio de **Izan Carlo Celis Afonso**, desarrollador web Full Stack. No es una plantilla: está pensado para que quien lo revise vea **cómo trabajo**, no solo qué sé.

> 💡 **La idea.** Un portfolio rápido y cuidado, pero sobre todo *comprobable*: cada proyecto tiene una **ficha técnica** con el reto, las decisiones, las pruebas y las cifras, y la propia web está construida con las mismas prácticas que defiendo (especificación primero, tipos, tests y CI).

<div align="center">
<table>
  <tr>
    <td align="center"><img src="docs/readme/proyectos.png" width="420" alt="Sección de proyectos destacados"/><br/><sub><b>Proyectos destacados</b> con filtros por stack</sub></td>
    <td align="center"><img src="docs/readme/ficha.png" width="420" alt="Ficha técnica de Between con vídeos y capturas"/><br/><sub><b>Ficha técnica</b> con vídeos, galería y arquitectura</sub></td>
    <td align="center"><img src="docs/readme/movil.png" width="150" alt="Versión móvil"/><br/><sub><b>Móvil</b></sub></td>
  </tr>
</table>
</div>

## 🧩 Qué incluye

<table>
<tr>
<td width="50%" valign="top">

### 🌍 Bilingüe de verdad
- Rutas `/es` y `/en` **prerenderizadas** (SSG) y `/` que redirige según el idioma guardado o el del navegador.
- Las claves de traducción están **tipadas** y un test falla si ES y EN difieren.
- Contenido estructurado con el patrón `*Base` / `*I18n`: lo que no cambia (stack, enlaces) se escribe una vez.

</td>
<td width="50%" valign="top">

### 📄 Fichas técnicas por proyecto
- Qué es, mi papel, **el reto**, cifras, arquitectura, decisiones técnicas, calidad y stack.
- **Vídeos en bucle** que solo se reproducen mientras se ven y respetan «reducir movimiento».
- **PDF de una página** por idioma, generado con Playwright desde el propio repo.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🎨 Interfaz con carácter
- Tema **oscuro por defecto** y claro, con tokens CSS como única fuente de verdad.
- Hero con **red neuronal en canvas** que reacciona al ratón, cursor propio y animaciones con Framer Motion.
- Sin librerías de UI: **CSS Modules** por componente.

</td>
<td width="50%" valign="top">

### 🔎 SEO y accesibilidad
- Metadatos por idioma: título, descripción, canonical, `hreflang`, Open Graph y Twitter.
- `sitemap.xml` con alternativas por idioma generado en el build.
- Etiquetas `aria`, elementos decorativos ocultos a lectores de pantalla y «reducir movimiento» respetado.

</td>
</tr>
</table>

## 🏗️ Cómo está construido

```mermaid
flowchart LR
    subgraph Datos["📦 Datos tipados"]
        B["*Base<br/>stack · enlaces · medios"]
        T["*I18n<br/>textos por idioma"]
        M["mergeLocalized()"]
        B --> M
        T --> M
    end

    subgraph Build["⚙️ vite-react-ssg"]
        R["Rutas /:lang · /:lang/projects"]
        P["Prerender es + en"]
        S["gen-sitemap.mjs<br/>hreflang"]
    end

    M --> R --> P --> S
    P --> D["dist/ estático"]
    D --> V["▲ Vercel"]
    CI["GitHub Actions<br/>test + build"] -.-> Build
```

| Decisión | Por qué |
|---|---|
| **SSG en lugar de SPA** | HTML real para cada idioma: mejor SEO, primera carga rápida y previsualizaciones correctas al compartir el enlace. |
| **`*Base` / `*I18n` + `mergeLocalized`** | Añadir un proyecto es una entrada en cada registro; el orden de visualización sale del orden de claves y los tests detectan desajustes entre idiomas. |
| **Secciones bajo el pliegue con `lazy()`** | Hero y barra de navegación cargan al instante; el resto, en un único `Suspense`. |
| **Tokens CSS + CSS Modules** | Un solo sitio para color, radio y espacio; cada componente con su hoja, sin dependencias de UI. |
| **Anclas que funcionan en cualquier página** | `useSectionHref()` hace que `#projects` sea local en la portada y `/es#projects` en el resto. |

## 🧪 Calidad

| Capa | Herramienta | Qué comprueba |
|---|---|---|
| **Tests** | Vitest + Testing Library + jsdom | Paridad de claves ES/EN, coherencia de datos entre idiomas (decisiones, métricas, textos de medios) y la barra de navegación. 23 tests. |
| **Integración continua** | GitHub Actions | `npm ci` → tests → build en cada push y pull request. |
| **Lint** | Oxlint | `npx oxlint` |

## 🛠️ Stack

| Categoría | Tecnologías |
|---|---|
| **Núcleo** | React 19 · TypeScript · Vite 8 · React Router 6 |
| **Prerender** | vite-react-ssg |
| **Estilos** | CSS Modules · CSS custom properties |
| **Animación** | Framer Motion · Canvas API |
| **Iconos** | React Icons |
| **Pruebas y CI** | Vitest · Testing Library · Oxlint · GitHub Actions |
| **PDF** | Playwright (`playwright-core` con el Chrome o Edge instalado) |
| **Despliegue** | Vercel |

<details>
<summary><b>📁 Estructura del repositorio</b></summary>

```text
portafolio-izan/
├── src/
│   ├── pages/          # Home y ProjectsDetail (fichas técnicas)
│   ├── components/     # Hero, Proyectos, Método, Tecnologías, Experiencia, Contacto…
│   ├── data/           # proyectos, fichas, experiencia, tecnologías (patrón Base/I18n)
│   ├── i18n/           # configuración, proveedor, rutas y textos es/en
│   ├── styles/         # CSS Modules por componente
│   └── assets/         # imágenes y vídeos de las fichas
├── public/             # CV, PDFs de las fichas, favicons, og-image, robots
├── scripts/            # gen-sitemap.mjs · gen-ficha-pdf.mjs
├── specs/              # especificación del portfolio
├── docs/readme/        # imágenes de este README
└── .github/workflows/  # CI
```

</details>

## 🚀 Arrancar en local

Necesitas Node 20 o superior.

```bash
npm install
npm run dev          # http://localhost:5173
```

| Comando | Qué hace |
|---|---|
| `npm run build` | Prerender de `/es` y `/en` + `sitemap.xml` en `dist/` |
| `npm run preview` | Sirve el build en local |
| `npm run test -- --run` | Tests una sola vez (lo que ejecuta la CI) |
| `npx oxlint` | Lint |

### Regenerar los PDF de las fichas

```bash
npm i --no-save playwright-core
node scripts/gen-ficha-pdf.mjs     # escribe public/ficha-between-{es,en}.pdf
```

Usa el Chrome o Edge que ya tengas instalado (o `BROWSER_PATH`); no descarga ningún navegador.

## 📬 Contacto

Estoy abierto a nuevas oportunidades como desarrollador web Full Stack.

[![Email](https://img.shields.io/badge/Email-izanwork2@gmail.com-ea4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:izanwork2@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Izan_Celis_Afonso-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/izan-celis-afonso/)
[![GitHub](https://img.shields.io/badge/GitHub-IzanKing2-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/IzanKing2)

<div align="center">
<img src="docs/readme/divider.svg" alt="" width="100%"/>
<sub>Especificación primero, código después, y todo comprobado. 💛</sub>
</div>
