/**
 * Sayfa bazlı SEO bilgileri: title, meta description, Open Graph ve Schema.org.
 *
 * Tek kaynaktır: tarayıcıda SeoManager, build sırasında scripts/prerender.mjs aynı bilgileri
 * kullanır. Bir sayfanın başlığını veya açıklamasını değiştirmek için yalnızca bu dosya
 * düzenlenir. App.jsx'e yeni bir sayfa eklenirse PAGES listesine de eklenmelidir; listede
 * olmayan adresler "sayfa bulunamadı" sayılır ve arama motorlarına kapatılır.
 */
import { allProjects } from '../data/projects'
import { getImage } from '../data/images'

/**
 * Sitenin tam adresi, sonda "/" olmadan (ör. 'https://www.ornekalanadi.com.tr').
 * TODO: Alan adı alınınca yazılacak. Boşken canonical, og:url, sitemap.xml ve tam adres
 * isteyen Schema.org alanları (url, logo, BreadcrumbList) üretilmez.
 */
export const SITE_URL = ''

export const SITE_NAME = 'ÖZG ÇELİK YAPI'
const BRAND = ` | ${SITE_NAME}`

// Doğrulanmış işletme bilgileri (Footer.jsx, Contact.jsx ve Kvkk.jsx'teki değerlerle aynı).
// Çalışma günleri, hizmet bölgesi ve kuruluş yılı doğrulanmadığı için eklenmedi.
const BUSINESS = {
  telephone: '+90 534 778 83 57',
  email: 'ozgcelikozgurunal@hotmail.com',
  streetAddress: 'Çerkez Taşköprü',
  addressLocality: 'Düzce',
  addressCountry: 'TR',
  latitude: 40.856028,
  longitude: 31.098944,
}

// Google logoyu beyaz zeminde gösterir: koyu renkli logo kullanılır
const LOGO_PATH = getImage('logo/ozg-celik-yapi-logo-kapali').src

/** Sayfa adresine göre başlık ve açıklama (her sayfa farklı bir aramaya hizmet eder) */
const PAGES = {
  '/': {
    title: `${SITE_NAME} | Düzce Çelik Konstrüksiyon Firması`,
    description:
      "ÖZG ÇELİK YAPI, Düzce'deki üretim tesisinde çelik konstrüksiyon projelendirme, imalat ve montaj hizmeti sunar. Fabrika, depo, hangar ve spor yapıları.",
    business: true,
  },
  '/ilkelerimiz-ve-degerlerimiz': {
    title: `İlkelerimiz ve Değerlerimiz${BRAND}`,
    description:
      "Güvenilirlik, insana saygı, saygınlık ve üstün kalite: ÖZG ÇELİK YAPI'nın çelik yapı projelerindeki çalışma anlayışını belirleyen ilke ve değerler.",
  },
  '/projelerimiz': {
    title: `Çelik Konstrüksiyon Projelerimiz${BRAND}`,
    description:
      'Yüzme havuzu, uçak bakım hangarı, fabrika binası ve soğuk hava deposu gibi çelik konstrüksiyon projelerimizi konum ve tonaj bilgileriyle inceleyin.',
  },
  '/galerimiz': {
    title: `Çelik Yapı Proje Fotoğrafları${BRAND}`,
    description:
      "Karabük, Edremit ve İzmir'deki kapalı spor salonları ile araç muayene istasyonları dahil çelik konstrüksiyon uygulamalarımızdan proje fotoğrafları.",
  },
  '/faaliyet-alanlari': {
    title: `Çelik Konstrüksiyon İmalat ve Montaj${BRAND}`,
    description:
      'Çelik yapılarda proje ve statik hesap, detay tasarım, imalat, montaj, çatı-cephe kaplama, inşaat taahhüt ve anahtar teslim çelik tesis hizmetleri.',
  },
  '/referanslarimiz': {
    title: `Çelik Yapı Referanslarımız${BRAND}`,
    description:
      "İstanbul, Kocaeli, Sakarya, İzmir ve Kütahya başta olmak üzere Türkiye'nin pek çok ilinde yaptığımız çelik konstrüksiyon işlerinin konum ve tonaj listesi.",
  },
  '/iletisim': {
    title: `Çelik Konstrüksiyon Teklifi ve İletişim${BRAND}`,
    description:
      "Çelik konstrüksiyon projeniz için teklif formunu doldurun ya da +90 (534) 778 83 57 numarasından bize ulaşın. Fabrikamız Çerkez Taşköprü, Düzce'de.",
  },
  '/kvkk': {
    title: `KVKK Aydınlatma Metni${BRAND}`,
    description:
      'ÖZG ÇELİK YAPI internet sitesindeki iletişim ve teklif formlarıyla işlenen kişisel verilere ilişkin KVKK aydınlatma metni.',
  },
}

/** Bilinmeyen adresler: arama motorlarına kapatılır */
export const NOT_FOUND_PATH = '/404'
const NOT_FOUND = {
  title: `Sayfa Bulunamadı${BRAND}`,
  description: 'Aradığınız sayfa bulunamadı. Ana sayfadan veya menüden devam edebilirsiniz.',
  robots: 'noindex',
}

const formatTonnage = (t) => t.toLocaleString('tr-TR')

/**
 * Proje adı + doğrulanmış konum; konum adda zaten geçiyorsa tekrar yazılmaz.
 * Ör. "Atatürk Havalimanı Uçak Bakım Hangar Binası, Yeşilköy / İstanbul",
 * ama "Yarı Olimpik Yüzme Havuzu – Samsun" olduğu gibi kalır.
 */
export function projectNameWithPlace(project) {
  const place = project.verifiedLocation
  if (!place) return project.name
  const inName = place.split('/').every((part) => project.name.includes(part.trim()))
  return inName ? project.name : `${project.name}, ${place}`
}

/** Proje detay sayfası: başlık ve açıklama projenin kendi verisinden üretilir */
function projectSeo(project) {
  return {
    title: `${project.name}${BRAND}`,
    description: `${projectNameWithPlace(project)}: toplam ${formatTonnage(project.tonnage)} ton çelik konstrüksiyon. ÖZG ÇELİK YAPI referans projesinin fotoğrafları ve bilgileri.`,
    breadcrumb: project.name,
  }
}

const PROJECT_PAGES = Object.fromEntries(allProjects.map((p) => [p.detailPath, p]))

/** Arama motorlarına açık bütün adresler (prerender ve sitemap.xml bu listeyi kullanır) */
export const INDEXABLE_PATHS = [...Object.keys(PAGES), ...Object.keys(PROJECT_PAGES)]

// "/projelerimiz/" ile "/projelerimiz" aynı sayfadır
const normalize = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname)

/**
 * Bir adresin SEO bilgileri.
 * @returns {{path:string, title:string, description:string, robots?:string, jsonLd:object[]}}
 */
export function getSeo(pathname) {
  const path = normalize(pathname)
  const project = PROJECT_PAGES[path]
  const page = PAGES[path] ?? (project && projectSeo(project)) ?? NOT_FOUND
  const indexable = page !== NOT_FOUND

  const jsonLd = []
  if (page.business) jsonLd.push(businessSchema(page.description))
  if (page.breadcrumb && SITE_URL) jsonLd.push(breadcrumbSchema(path, page.breadcrumb))

  return {
    path: indexable ? path : null,
    title: page.title,
    description: page.description,
    robots: page.robots,
    jsonLd,
  }
}

/** Schema.org: işletme bilgileri (yalnızca ana sayfada) */
function businessSchema(description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    ...(SITE_URL && { '@id': `${SITE_URL}/#isletme`, url: `${SITE_URL}/` }),
    name: SITE_NAME,
    description,
    ...(SITE_URL && { logo: SITE_URL + LOGO_PATH, image: SITE_URL + LOGO_PATH }),
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.addressLocality,
      addressCountry: BUSINESS.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude,
    },
    hasMap: `https://www.google.com/maps?q=${BUSINESS.latitude},${BUSINESS.longitude}`,
  }
}

/** Schema.org: Ana Sayfa › Projelerimiz › Proje (tam adres gerektirir) */
function breadcrumbSchema(path, name) {
  const items = [
    ['Ana Sayfa', '/'],
    ['Projelerimiz', '/projelerimiz'],
    [name, path],
  ]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([itemName, itemPath], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: itemName,
      item: SITE_URL + itemPath,
    })),
  }
}

/**
 * <head> etiketleri (title hariç). Prerender bunları HTML'e yazar, SeoManager sayfa
 * değiştikçe günceller; ikisi de data-seo özniteliğiyle işaretler.
 * @returns {{tag:string, attrs:object, text?:string}[]}
 */
export function headTags(seo) {
  const meta = (key, name, content) => ({ tag: 'meta', attrs: { [key]: name, content } })
  const url = SITE_URL && seo.path ? SITE_URL + seo.path : ''

  return [
    meta('name', 'description', seo.description),
    seo.robots && meta('name', 'robots', seo.robots),
    url && { tag: 'link', attrs: { rel: 'canonical', href: url } },
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:locale', 'tr_TR'),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    url && meta('property', 'og:url', url),
    meta('name', 'twitter:card', 'summary'),
    ...seo.jsonLd.map((data) => ({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      // "</script>" dizisi JSON'un içinde etiketi kapatmasın
      text: JSON.stringify(data).replace(/</g, '\\u003c'),
    })),
  ].filter(Boolean)
}
