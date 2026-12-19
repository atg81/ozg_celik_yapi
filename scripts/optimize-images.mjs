/**
 * ÖZG ÇELİK YAPI — Görsel optimizasyon betiği
 *
 * Proje ve galeri fotoğraflarının WebP formatında, farklı genişliklerde
 * optimize edilmiş kopyalarını üretir. ORİJİNAL DOSYALARA DOKUNMAZ.
 *
 * Kaynak  : src/assets/images/{projects/*, gallery/*, project, ana_sayfa, faaliyet, ilkeler_degerler, logo}
 * Çıktı   : src/assets/images/optimized/<aynı klasör yolu>/<ad>-<genişlik>.webp
 * Manifest: src/assets/images/optimized/manifest.json
 *           (her klasör için sıralı fotoğraf listesi, genişlik/yükseklik ve varyantlar)
 *
 * Kullanım: npm run optimize:images
 * Yeni fotoğraf eklendiğinde veya silindiğinde betiği yeniden çalıştırmak yeterlidir.
 * Değişmeyen dosyalar atlanır; kaynağı silinen çıktılar temizlenir.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const IMAGES_DIR = path.join(ROOT, 'src/assets/images')
const OUT_DIR = path.join(IMAGES_DIR, 'optimized')

/** Üretilecek hedef genişlikler (px). Orijinalden büyük varyant üretilmez. */
const TARGET_WIDTHS = [480, 960, 1600]
const WEBP_OPTIONS = { quality: 76, effort: 5 }
const SOURCE_EXT = /\.(jpe?g|png)$/i

/** İşlenecek kaynak klasörleri (IMAGES_DIR'e göre) */
const sourceFolders = [
  ...listDirs('projects').map((d) => `projects/${d}`),
  ...listDirs('gallery').map((d) => `gallery/${d}`),
  'project', // Projeler sayfasındaki kart kapakları (detay sayfası üst görseli)
  // Sayfa görselleri ve logolar
  'ana_sayfa',
  'faaliyet',
  'ilkeler_degerler',
  'logo',
]

function listDirs(rel) {
  const abs = path.join(IMAGES_DIR, rel)
  if (!fs.existsSync(abs)) return []
  return fs.readdirSync(abs, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort()
}

const TR_MAP = { ç: 'c', ğ: 'g', ı: 'i', i̇: 'i', ö: 'o', ş: 's', ü: 'u' }
function slugify(fileName) {
  const base = fileName.replace(/(\.(jpe?g|png))+$/i, '')
  return base
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıöşü]|i̇/g, (ch) => TR_MAP[ch] || ch)
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'gorsel'
}

const naturalCompare = new Intl.Collator('tr', { numeric: true, sensitivity: 'base' }).compare

function variantWidths(originalWidth) {
  const widths = TARGET_WIDTHS.filter((w) => w < originalWidth)
  const top = Math.min(originalWidth, TARGET_WIDTHS[TARGET_WIDTHS.length - 1])
  if (!widths.includes(top)) widths.push(top)
  return widths
}

const kb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`

async function processFolder(rel) {
  const srcDir = path.join(IMAGES_DIR, rel)
  const outDir = path.join(OUT_DIR, rel)
  fs.mkdirSync(outDir, { recursive: true })

  const files = fs.readdirSync(srcDir).filter((f) => SOURCE_EXT.test(f)).sort(naturalCompare)
  const usedNames = new Set()
  const expected = new Set()
  const entries = []
  let srcBytes = 0
  let outBytes = 0
  let written = 0

  for (const file of files) {
    const srcPath = path.join(srcDir, file)
    const srcStat = fs.statSync(srcPath)
    srcBytes += srcStat.size

    let name = slugify(file)
    for (let n = 2; usedNames.has(name); n++) name = `${slugify(file)}-${n}`
    usedNames.add(name)

    // EXIF yönü uygulanmış gerçek boyutlar
    const meta = await sharp(srcPath).metadata()
    const rotated = (meta.orientation || 1) >= 5
    const origW = rotated ? meta.height : meta.width
    const origH = rotated ? meta.width : meta.height

    const widths = variantWidths(origW)
    for (const w of widths) {
      const outName = `${name}-${w}.webp`
      const outPath = path.join(outDir, outName)
      expected.add(outName)
      const fresh = fs.existsSync(outPath) && fs.statSync(outPath).mtimeMs >= srcStat.mtimeMs
      if (!fresh) {
        await sharp(srcPath).rotate().resize({ width: w, withoutEnlargement: true }).webp(WEBP_OPTIONS).toFile(outPath)
        written++
      }
      outBytes += fs.statSync(outPath).size
    }

    const maxW = widths[widths.length - 1]
    entries.push({
      source: file,
      name,
      width: maxW,
      height: Math.round((origH / origW) * maxW),
      widths,
    })
  }

  // Kaynağı silinmiş eski çıktıları temizle
  for (const f of fs.readdirSync(outDir)) {
    if (f.endsWith('.webp') && !expected.has(f)) fs.rmSync(path.join(outDir, f))
  }

  return { entries, srcBytes, outBytes, written }
}

const manifest = { generatedBy: 'scripts/optimize-images.mjs', widths: TARGET_WIDTHS, folders: {} }
let totalSrc = 0
let totalOut = 0
console.log('Klasör'.padEnd(38), 'Adet', 'Orijinal'.padStart(10), 'WebP (tüm varyantlar)'.padStart(22), 'Yeni')
for (const rel of sourceFolders) {
  const { entries, srcBytes, outBytes, written } = await processFolder(rel)
  manifest.folders[rel] = entries
  totalSrc += srcBytes
  totalOut += outBytes
  console.log(rel.padEnd(38), String(entries.length).padStart(4), kb(srcBytes).padStart(10), kb(outBytes).padStart(22), String(written).padStart(4))
}
fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log('-'.repeat(84))
console.log('TOPLAM'.padEnd(38), '    ', kb(totalSrc).padStart(10), kb(totalOut).padStart(22))
