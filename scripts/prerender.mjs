/**
 * Prerender — her sayfanın hazır HTML'ini üretir (`npm run build`'in son adımı).
 *
 * Neden: Site React ile tarayıcıda çiziliyor; arama motorları ve WhatsApp / LinkedIn gibi
 * paylaşım önizlemeleri ise önce sunucudan gelen HTML'e bakar. Bu betik her adres için
 * sayfanın içeriğini, <title> ve meta etiketlerini içeren ayrı bir HTML dosyası yazar.
 * Tarayıcıda React bu HTML'i canlandırır (src/main.jsx), görünüm ve davranış değişmez.
 *
 * Çıktı (dist/):
 *   index.html                       → /
 *   projelerimiz.html                → /projelerimiz
 *   projelerimiz/<proje>.html        → /projelerimiz/<proje>
 *   404.html                         → bilinmeyen adresler (sunucu 404 koduyla gönderir)
 *   robots.txt, sitemap.xml          → sitemap yalnızca src/seo/seo.js'te SITE_URL yazılıysa
 *
 * Adımlar: `vite build` (tarayıcı paketi) → `vite build --ssr` (dist-ssr/) → bu betik.
 * Yeni paket gerektirmez: React'in react-dom/static ve React Router'ın StaticRouter'ı kullanılır.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

// Klasörler isteğe bağlı olarak verilebilir: node scripts/prerender.mjs <dist> <dist-ssr>
const ROOT = process.cwd()
const DIST = path.resolve(ROOT, process.argv[2] ?? 'dist')
const SSR_DIR = path.resolve(ROOT, process.argv[3] ?? 'dist-ssr')
const MANIFEST_DIR = path.join(DIST, '.vite')

// Ayrı paket olarak yüklenen sayfalar: HTML'leri bu paketlerin CSS'ini baştan yükler,
// yoksa sayfa JavaScript gelene kadar stilsiz görünür
const LAZY_PAGES = [
  { match: (p) => p === '/galerimiz', entry: 'src/pages/Gallery.jsx' },
  { match: (p) => p.startsWith('/projelerimiz/'), entry: 'src/pages/ProjectDetail.jsx' },
]

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** headTags() çıktısını HTML'e çevirir; SeoManager'ın bulabilmesi için data-seo ile işaretler */
function tagToHtml({ tag, attrs, text }) {
  const attributes = Object.entries(attrs)
    .map(([name, value]) => ` ${name}="${escapeHtml(value)}"`)
    .join('')
  const open = `<${tag}${attributes} data-seo>`
  // JSON-LD metni seo.js'te güvenli hâle getirildi ("<" kaçışlı); HTML kaçışı uygulanmaz
  return tag === 'meta' || tag === 'link' ? open : `${open}${text ?? ''}</${tag}>`
}

/** Ayrı paket olarak yüklenen sayfanın CSS ve JS dosyaları (ana paket hariç) */
function lazyAssets(manifest, entry) {
  const css = new Set()
  const js = new Set()
  const seen = new Set()
  const visit = (key) => {
    if (seen.has(key)) return
    seen.add(key)
    const chunk = manifest[key]
    if (!chunk || chunk.isEntry) return
    js.add(chunk.file)
    chunk.css?.forEach((file) => css.add(file))
    chunk.imports?.forEach(visit)
  }
  visit(entry)
  return [
    ...[...css].map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`),
    ...[...js].map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`),
  ]
}

/**
 * React, çizdiği bazı etiketleri (ör. logo için <link rel="preload">) HTML'in başına koyar.
 * Bunlar <head>'e taşınır; kök öğenin içinde yalnızca sayfanın kendisi kalır.
 */
function splitHoisted(html) {
  const hoisted = []
  let rest = html
  for (let match; (match = rest.match(/^<(link|meta)\b[^>]*>/)); ) {
    hoisted.push(match[0])
    rest = rest.slice(match[0].length)
  }
  return { hoisted, body: rest }
}

const outFile = (route) => {
  if (route === '/') return 'index.html'
  return `${route.slice(1)}.html`
}

async function main() {
  const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
  const manifest = JSON.parse(fs.readFileSync(path.join(MANIFEST_DIR, 'manifest.json'), 'utf8'))
  const server = await import(pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href)
  const { render, getSeo, headTags, INDEXABLE_PATHS, NOT_FOUND_PATH, SITE_URL } = server

  for (const marker of ['<title>ÖZG ÇELİK YAPI</title>', '<div id="root"></div>']) {
    if (!template.includes(marker)) throw new Error(`index.html içinde "${marker}" bulunamadı`)
  }

  const routes = [...INDEXABLE_PATHS, NOT_FOUND_PATH]
  for (const route of routes) {
    const isNotFound = route === NOT_FOUND_PATH
    const seo = getSeo(route)
    const { hoisted, body } = splitHoisted(await render(route))
    const lazy = LAZY_PAGES.find((page) => page.match(route))

    const head = [
      `<title>${escapeHtml(seo.title)}</title>`,
      ...headTags(seo).map(tagToHtml),
      ...hoisted,
      ...(lazy ? lazyAssets(manifest, lazy.entry) : []),
    ].join('\n  ')

    const html = template
      .replace('<title>ÖZG ÇELİK YAPI</title>', head)
      .replace(
        '<div id="root"></div>',
        `<div id="root" data-route="${isNotFound ? '*' : route}">${body}</div>`
      )

    const file = isNotFound ? '404.html' : outFile(route)
    fs.mkdirSync(path.dirname(path.join(DIST, file)), { recursive: true })
    fs.writeFileSync(path.join(DIST, file), html)
    console.log(`  ${route.padEnd(58)} → dist/${file}`)
  }

  // robots.txt: bütün site taranabilir; sitemap adresi yalnızca alan adı belliyse yazılır
  const robots = ['User-agent: *', 'Allow: /']
  if (SITE_URL) robots.push('', `Sitemap: ${SITE_URL}/sitemap.xml`)
  fs.writeFileSync(path.join(DIST, 'robots.txt'), `${robots.join('\n')}\n`)

  if (SITE_URL) {
    const urls = INDEXABLE_PATHS.map((p) => `  <url><loc>${escapeHtml(SITE_URL + p)}</loc></url>`)
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
    fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml)
    console.log(`  sitemap.xml: ${INDEXABLE_PATHS.length} adres`)
  } else {
    console.log('  sitemap.xml üretilmedi: src/seo/seo.js içinde SITE_URL boş (alan adı bekleniyor)')
  }

  // Yalnızca build sırasında gereken dosyalar yayına gitmez
  fs.rmSync(SSR_DIR, { recursive: true, force: true })
  fs.rmSync(MANIFEST_DIR, { recursive: true, force: true })
  console.log(`Prerender tamam: ${routes.length} sayfa`)
}

main().catch((error) => {
  console.error('Prerender başarısız:', error)
  process.exit(1)
})
