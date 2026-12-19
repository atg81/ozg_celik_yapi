/**
 * Sayfa görselleri — optimize edilmiş WebP kopyalar
 *
 * Kopyalar `npm run optimize:images` ile üretilir (orijinallere dokunulmaz).
 * photos.js bütün galeri fotoğraflarının adreslerini içerir ve yalnızca galeri
 * sayfalarıyla yüklenir; burada yalnızca sayfalarda doğrudan kullanılan görseller
 * vardır, böylece ana paket küçük kalır.
 */
const urls = import.meta.glob(
  [
    '../assets/images/optimized/{project,ana_sayfa,faaliyet,ilkeler_degerler,logo}/*.webp',
    // Kapaklar: orijinalleri galeride de bulunan fotoğraflar (aynı dosyanın hazır kopyaları)
    '../assets/images/optimized/gallery/general/1-*.webp',
    '../assets/images/optimized/gallery/spor-salonu-edremit/edremit-kapali-spor-salonu-007-*.webp',
    '../assets/images/optimized/projects/dumlupinar-havuz/img-0201-*.webp',
  ],
  { eager: true, query: '?url', import: 'default' }
)

// Betiğin ürettiği genişlikler (scripts/optimize-images.mjs → TARGET_WIDTHS)
const WIDTHS = [480, 960, 1600]

/**
 * Görsel nesnesi: <img> özellikleri + kopya listesi (ResponsiveImage kullanır).
 * @param {{w:number, url:string}[]} variants küçükten büyüğe sıralı kopyalar
 */
export function toImage(variants, width, height) {
  // Varsayılan src: 960 px veya mevcut en yakın küçük kopya
  const fallback = [...variants].reverse().find((v) => v.w <= 960) ?? variants[0]

  return {
    src: fallback?.url,
    srcSet: variants.map((v) => `${v.url} ${v.w}w`).join(', '),
    variants,
    width,
    height,
  }
}

/**
 * Tek bir sayfa görseli.
 * @param {string} path   optimized/ altındaki yol, genişlik eki olmadan, ör. 'project/trabzon'
 * @param {number} width  en büyük kopyanın genişliği
 * @param {number} height en büyük kopyanın yüksekliği
 */
export function getImage(path, width = 1600, height = 1200) {
  const variants = [...WIDTHS.filter((w) => w < width), width]
    .map((w) => ({ w, url: urls[`../assets/images/optimized/${path}-${w}.webp`] }))
    .filter((v) => v.url)

  return toImage(variants, width, height)
}

/**
 * Kapak görseli için sizes değeri.
 * Kapak, ilk ekranı (ekran yüksekliği − navbar) "object-fit: cover" ile doldurur. Dikey
 * ekranlarda görsel yüksekliğe göre büyütüldüğü için gereken genişlik ekran genişliğinden
 * fazladır: max(ekran genişliği, alan yüksekliği × görsel oranı).
 * 85px = index.css'teki --navbar-height (sizes içinde CSS değişkeni kullanılamaz).
 */
export const coverSizes = ({ width, height }) =>
  `max(100vw, calc((100vh - 85px) * ${(width / height).toFixed(4)}))`

/** Navbar ve footer logosu: en fazla 156 px genişlikte gösterilir, 480 px'lik kopya yeterlidir */
export const LOGO = {
  src: urls['../assets/images/optimized/logo/ozg-celik-yapi-logo-480.webp'],
  width: 480,
  height: 160,
}
