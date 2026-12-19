/**
 * Proje fotoğrafları — optimize edilmiş WebP kopyalar
 *
 * Görseller `npm run optimize:images` komutuyla
 * src/assets/images/optimized/ klasörüne üretilir (orijinallere dokunulmaz).
 * Her fotoğrafın 480 / 960 / 1600 px genişliğinde kopyası vardır;
 * orijinali daha dar olan fotoğraflarda en büyük kopya orijinal genişliktedir.
 */
import manifest from '../assets/images/optimized/manifest.json'
import { toImage } from './images'

// Bütün WebP dosyalarının derlenmiş URL'leri (yalnızca adres; dosyalar ihtiyaç anında yüklenir)
const urls = import.meta.glob('../assets/images/optimized/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
})

const urlFor = (folder, name, width) =>
  urls[`../assets/images/optimized/${folder}/${name}-${width}.webp`]

/**
 * Bir klasördeki fotoğrafları döndürür.
 * @param {string} folder  manifest klasör anahtarı, ör. 'projects/trabzon'
 * @param {string} altBase alt metninin başı, ör. proje adı
 * @param {string[]} [hidden] gösterilmeyecek fotoğrafların orijinal dosya adları (ör. tekrarlar)
 * @returns {{src:string, srcSet:string, variants:object[], width:number, height:number, alt:string}[]}
 */
export function getPhotos(folder, altBase, hidden = []) {
  const items = (manifest.folders[folder] ?? []).filter((item) => !hidden.includes(item.source))

  return items.map((item, index) => {
    const variants = item.widths
      .map((w) => ({ w, url: urlFor(folder, item.name, w) }))
      .filter((v) => v.url)

    return {
      ...toImage(variants, item.width, item.height),
      alt: `${altBase} – fotoğraf ${index + 1}`
    }
  })
}

/**
 * Tek bir görselin optimize kopyası (ör. kapak görselleri, 'project' klasörü).
 * @param {string} folder  manifest klasör anahtarı
 * @param {string} source  orijinal dosya adı, ör. 'trabzon.jpeg'
 */
export function getPhoto(folder, source, alt = '') {
  const items = manifest.folders[folder] ?? []
  const index = items.findIndex((item) => item.source === source)
  if (index === -1) return null
  const photo = getPhotos(folder, alt)[index]
  return { ...photo, alt }
}
