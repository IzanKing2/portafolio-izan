/**
 * Generates the one-page PDF data sheet of Between (es + en) into public/.
 *
 *   npm i --no-save playwright-core
 *   node scripts/gen-ficha-pdf.mjs
 *
 * Uses the Chrome or Edge already installed (no browser download). Set
 * BROWSER_PATH to point at another executable; set PREVIEW_DIR to also save a PNG preview of each page. The copy below mirrors the
 * Between entry in src/data/projectDetails.ts: keep both in sync.
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const shots = ['ruleta', 'limites', 'misiones'].map((n) => {
  const b64 = readFileSync(resolve(root, `src/assets/between/${n}.png`)).toString('base64')
  return `data:image/png;base64,${b64}`
})

const SITE = 'https://portafolio-izan.vercel.app'
const LINKEDIN = 'https://www.linkedin.com/in/izan-celis-afonso/'

const content = {
  es: {
    lang: 'es',
    file: 'ficha-between-es.pdf',
    kind: 'Producto propio · en producción',
    sub: 'Juego privado para parejas, instalable como PWA',
    challengeH: 'El reto',
    challenge:
      'Que dos personas jueguen a algo íntimo en sus móviles sin que ninguna pueda ver lo que la otra no quiere compartir: el consentimiento tenía que ser una regla del sistema y no un aviso, y todo tenía que sentirse sincronizado en tiempo real.',
    roleH: 'Mi papel',
    role: 'Autor único de todo el producto: especificación, diseño, código, despliegue, aspectos legales y marketing.',
    metrics: [
      ['800+', 'tests unitarios'],
      ['25', 'tests e2e'],
      ['190', 'migraciones SQL'],
      ['13', 'ADRs'],
    ],
    archH: 'Arquitectura',
    archNote: 'Casi toda la lógica vive en PostgreSQL, con RLS por pareja. Realtime sincroniza los dos móviles.',
    decisionsH: 'Decisiones técnicas',
    decisions: [
      ['Privacidad y consentimiento estructurales', 'Cada pareja es un espacio aislado con Row Level Security. Los límites de cada persona se aplican en el motor y nunca se revelan a la otra.'],
      ['Lógica de negocio en PostgreSQL', 'Funciones security definer, triggers y pg_cron para misiones, puntos, rachas y recordatorios.'],
      ['Azar validado en el servidor', 'Funciones que bloquean la fila y comprueban turno, fase y pareja: una acción duplicada no corrompe la partida.'],
      ['Tiempo real y partidas asíncronas', 'Supabase Realtime sincroniza los dos móviles; las partidas «sin prisa» son asíncronas.'],
      ['Notificaciones sin filtrar datos', 'Web Push y email con Edge Functions: texto genérico en la pantalla de bloqueo y deduplicado.'],
      ['Bilingüe de verdad', 'App, contenido, avisos y correos en ES y EN; un test falla si las claves de los dos idiomas difieren.'],
    ],
    qualityH: 'Calidad y pruebas',
    quality: [
      '800+ tests unitarios (Vitest) y 25 e2e (Playwright).',
      '55 scripts SQL que prueban RLS actuando como cada miembro de la pareja y como un extraño.',
      'Spec de producto de 100+ secciones, 26 specs técnicas y 13 ADRs.',
    ],
    stackH: 'Stack',
    links: 'Producto',
    portfolio: 'Ficha completa',
    footer: 'Izan Carlo Celis Afonso · Desarrollador Web Full Stack',
    notify: 'Sin contenido en pantalla de bloqueo',
    shotAlt: ['Ruleta sincronizada', 'Límites de consentimiento privados', 'Misiones'],
  },
  en: {
    lang: 'en',
    file: 'ficha-between-en.pdf',
    kind: 'Own product · live',
    sub: 'Private game for couples, installable as a PWA',
    challengeH: 'The challenge',
    challenge:
      'Let two people play something intimate on their phones without either seeing what the other does not want to share: consent had to be a rule of the system, not a notice, and everything had to feel synchronised in real time.',
    roleH: 'My role',
    role: 'Sole author of the whole product: specification, design, code, deployment, legal and marketing.',
    metrics: [
      ['800+', 'unit tests'],
      ['25', 'e2e tests'],
      ['190', 'SQL migrations'],
      ['13', 'ADRs'],
    ],
    archH: 'Architecture',
    archNote: 'Almost all the logic lives in PostgreSQL, with per-couple RLS. Realtime keeps both phones in sync.',
    decisionsH: 'Technical decisions',
    decisions: [
      ['Privacy and consent as structural rules', "Every couple is an isolated space with Row Level Security. Each person's limits are applied in the engine and never revealed to the other."],
      ['Business logic in PostgreSQL', 'security definer functions, triggers and pg_cron for missions, points, streaks and reminders.'],
      ['Randomness validated on the server', 'Functions that lock the row and check turn, phase and couple: a duplicate action cannot corrupt a game.'],
      ['Real time and asynchronous matches', 'Supabase Realtime keeps both phones in sync; "no rush" matches are asynchronous.'],
      ['Notifications that do not leak data', 'Web Push and email via Edge Functions: generic lock-screen text and deduplication.'],
      ['Truly bilingual', 'App, content, notifications and emails in ES and EN; a test fails if the keys of the two languages differ.'],
    ],
    qualityH: 'Quality and testing',
    quality: [
      '800+ unit tests (Vitest) and 25 e2e tests (Playwright).',
      '55 SQL scripts that test RLS acting as each member of the couple and as a stranger.',
      '100+ section product spec, 26 technical specs and 13 ADRs.',
    ],
    stackH: 'Stack',
    links: 'Product',
    portfolio: 'Full write-up',
    footer: 'Izan Carlo Celis Afonso · Full Stack Web Developer',
    notify: 'No content on the lock screen',
    shotAlt: ['Synchronised roulette', 'Private consent limits', 'Missions'],
  },
}

const stack = [
  'Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Supabase', 'PostgreSQL', 'RLS', 'pg_cron',
  'Edge Functions', 'Web Push', 'PWA', 'Stripe', 'Vitest', 'Playwright', 'Vercel',
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function html(c) {
  return `<!doctype html>
<html lang="${c.lang}"><head><meta charset="utf-8"><title>Between · ${esc(c.sub)}</title>
<style>
@page { size: A4; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
:root { --bg:#09090b; --surface:#121216; --surface2:#17171d; --line:rgba(255,255,255,.14); --text:#ededf0; --muted:#8e8e99; --accent:#f5c400 }
html, body { width: 210mm; height: 297mm; background: var(--bg); color: var(--text);
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact }
.page { width: 210mm; height: 297mm; padding: 11mm 12mm 9mm; display: flex; flex-direction: column; gap: 4.2mm; overflow: hidden;
  background: radial-gradient(120mm 70mm at 85% 0, rgba(245,196,0,.10), transparent 70%), var(--bg) }
.mono { font-family: 'Cascadia Mono', Consolas, monospace }
.eyebrow { display: inline-block; padding: 1mm 2.6mm; border-radius: 99px; background: var(--accent); color: #0a0a0c; font-size: 2.4mm; font-weight: 700; letter-spacing: .14em; text-transform: uppercase }
h1 { font-size: 17mm; line-height: 1; letter-spacing: -.03em; margin-top: 2.5mm }
.sub { font-size: 4.2mm; color: var(--accent); margin-top: 1.5mm }
.top { display: flex; justify-content: space-between; align-items: flex-end; gap: 6mm }
.links { text-align: right; font-size: 2.9mm; line-height: 1.7; color: var(--muted) }
.links b { color: var(--text); font-weight: 600 }
a { color: inherit; text-decoration: none }
.label { font-size: 2.3mm; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); margin-bottom: 1.6mm }
.lead { display: grid; grid-template-columns: 1fr 84mm; gap: 6mm }
.lead p { font-size: 3.35mm; line-height: 1.6; color: rgba(237,237,240,.88) }
.lead .copy > * + * { margin-top: 3.4mm }
.shots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2mm; align-self: start }
.shots figure { margin: 0 }
.shots img { display: block; width: 100%; aspect-ratio: 9/16; object-fit: cover; object-position: top; border-radius: 2mm; border: .25mm solid var(--line) }
.shots figcaption { font-size: 2.1mm; line-height: 1.3; color: var(--muted); margin-top: 1mm }
.metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.4mm }
.metric { padding: 2.4mm 3.2mm; border-left: .7mm solid var(--accent); background: var(--surface) }
.metric b { display: block; font-size: 7.4mm; letter-spacing: -.02em }
.metric span { font-size: 2.2mm; letter-spacing: .1em; text-transform: uppercase; color: var(--muted) }
.arch { display: grid; grid-template-columns: 1fr auto 1fr auto 2.1fr auto 1fr; align-items: stretch; gap: 1.6mm }
.node { padding: 2.2mm 2.6mm; border: .25mm solid var(--line); border-radius: 2mm; background: var(--surface2) }
.node.main { border-color: var(--accent) }
.node b { display: block; font-size: 3.2mm }
.node small { display: block; margin-top: .6mm; font-size: 2mm; color: var(--muted); line-height: 1.35 }
.chips { display: flex; flex-wrap: wrap; gap: 1mm; margin-top: 1.2mm }
.chips span { padding: .5mm 1.7mm; border-radius: 99px; background: rgba(245,196,0,.12); color: var(--accent); font-size: 2mm }
.arrow { align-self: center; color: var(--accent); font-size: 3.4mm }
.archnote { font-size: 2.8mm; color: var(--muted); margin-top: 1.6mm }
.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.4mm }
.card { padding: 2.8mm 3.2mm; border: .25mm solid var(--line); border-radius: 2.2mm; background: linear-gradient(180deg, var(--surface2), var(--surface)) }
.card h4 { font-size: 3mm; margin-bottom: 1mm }
.card p { font-size: 2.6mm; line-height: 1.5; color: rgba(237,237,240,.8) }
.row2 { display: grid; grid-template-columns: 1.15fr 1fr; gap: 6mm }
ul { list-style: none }
li { position: relative; padding-left: 3.6mm; font-size: 2.9mm; line-height: 1.55; color: rgba(237,237,240,.86) }
li + li { margin-top: 1.1mm }
li::before { content: ''; position: absolute; left: 0; top: 1.6mm; width: 1.5mm; height: 1.5mm; border-radius: 50%; background: var(--accent) }
.pills { display: flex; flex-wrap: wrap; gap: 1.3mm }
.pills span { padding: .8mm 2.2mm; border: .25mm solid var(--line); border-radius: 99px; font-size: 2.3mm; color: var(--text) }
.foot { margin-top: auto; padding-top: 3mm; border-top: .25mm solid var(--line); display: flex; justify-content: space-between; font-size: 2.7mm; color: var(--muted) }
.foot b { color: var(--text) }
</style></head><body><div class="page">
  <div class="top">
    <div><span class="eyebrow mono">${esc(c.kind)}</span><h1>Between</h1><p class="sub">${esc(c.sub)}</p></div>
    <div class="links mono"><div>${esc(c.links)}: <a href="https://betweengame.com"><b>betweengame.com</b></a></div><div>${esc(c.portfolio)}: <a href="${SITE}/${c.lang}/projects#betweengame"><b>${SITE.replace('https://', '')}/${c.lang}/projects</b></a></div></div>
  </div>

  <div class="lead">
    <div class="copy">
      <div><div class="label mono">${esc(c.challengeH)}</div><p>${esc(c.challenge)}</p></div>
      <div><div class="label mono">${esc(c.roleH)}</div><p>${esc(c.role)}</p></div>
    </div>
    <div class="shots">${shots.map((s, i) => `<figure><img src="${s}" alt="${esc(c.shotAlt[i])}"><figcaption>${esc(c.shotAlt[i])}</figcaption></figure>`).join('')}</div>
  </div>

  <div class="metrics">${c.metrics.map(([v, l]) => `<div class="metric"><b>${v}</b><span class="mono">${esc(l)}</span></div>`).join('')}</div>

  <div>
    <div class="label mono">${esc(c.archH)}</div>
    <div class="arch">
      <div class="node"><b>PWA</b><small class="mono">Next.js 16 · React 19<br>Service Worker</small></div><span class="arrow">⇄</span>
      <div class="node"><b>Vercel</b><small class="mono">Server Components<br>Stripe</small></div><span class="arrow">⇄</span>
      <div class="node main"><b>Supabase</b><div class="chips mono"><span>Auth</span><span>PostgreSQL + RLS</span><span>Realtime</span><span>Edge Functions</span><span>pg_cron</span></div></div><span class="arrow">→</span>
      <div class="node"><b>Web Push · Email</b><small class="mono">${esc(c.notify)}</small></div>
    </div>
    <p class="archnote">${esc(c.archNote)}</p>
  </div>

  <div>
    <div class="label mono">${esc(c.decisionsH)}</div>
    <div class="cards">${c.decisions.map(([t, x]) => `<div class="card"><h4>${esc(t)}</h4><p>${esc(x)}</p></div>`).join('')}</div>
  </div>

  <div class="row2">
    <div><div class="label mono">${esc(c.qualityH)}</div><ul>${c.quality.map((q) => `<li>${esc(q)}</li>`).join('')}</ul></div>
    <div><div class="label mono">${esc(c.stackH)}</div><div class="pills mono">${stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div></div>
  </div>

  <div class="foot mono"><b>${esc(c.footer)}</b><span><a href="${LINKEDIN}">${LINKEDIN.replace('https://www.', '')}</a> · <a href="${SITE}">${SITE.replace('https://', '')}</a></span></div>
</div></body></html>`
}

const candidates = [
  process.env.BROWSER_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean)
const executablePath = candidates.find((p) => existsSync(p))
if (!executablePath) throw new Error('No Chrome/Edge found: set BROWSER_PATH')

let chromium
try {
  ;({ chromium } = await import('playwright-core'))
} catch {
  throw new Error('Missing playwright-core: run `npm i --no-save playwright-core` first')
}

const browser = await chromium.launch({ executablePath })
for (const c of Object.values(content)) {
  const page = await browser.newPage()
  await page.setContent(html(c), { waitUntil: 'load' })
  const out = resolve(root, 'public', c.file)
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true })
  if (process.env.PREVIEW_DIR) {
    await page.setViewportSize({ width: 794, height: 1123 })
    await page.screenshot({ path: resolve(process.env.PREVIEW_DIR, `${c.lang}.png`) })
  }
  console.log('wrote', pathToFileURL(out).href)
  await page.close()
}
await browser.close()
