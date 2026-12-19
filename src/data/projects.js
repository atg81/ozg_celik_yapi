// Proje kapakları — WebP kopyalar (orijinaller: src/assets/images/project/)
import { getImage } from './images'

/**
 * Proje alanları:
 *  - location         : Projeler sayfasındaki kartlarda gösterilen konum (mevcut veri)
 *  - verifiedLocation : Detay sayfasında gösterilen, doğrulanmış konum; bilinmiyorsa null
 *  - slug / detailPath: Detay sayfasının adresi (/projelerimiz/<slug>)
 *  - photoFolder      : Optimize fotoğrafların klasörü (src/assets/images/optimized/…)
 *  - cover            : Detay sayfası üst görseli (images/project/ klasöründeki kapak)
 */

/**
 * Öne çıkan proje verisi
 */
export const featuredProject = {
  id: 'trabzon-yuzme-havuzu',
  name: '2011 EYOF Açılır Kapanır Yüzme Havuzu',
  location: 'Ortahisar / Trabzon',
  year: 2010,
  showYear: true, // Yapım yılı yalnızca doğrulanmış projelerde gösterilir
  tonnage: 960,
  image: getImage('project/trabzon', 1024, 680),
  description:
    'Trabzon\'un Ortahisar ilçesinde gerçekleştirilen Mehmet Akif Ersoy Yüzme Havuzu projesi, ÖZG ÇELİK YAPI\'nın yapısal çelik alanındaki tecrübesini yansıtan uygulamalarından biridir. Projede toplam 960 ton çelik konstrüksiyon çalışması gerçekleştirilmiştir.',
  verifiedLocation: 'Trabzon',
  slug: 'trabzon-eyof-yuzme-havuzu',
  photoFolder: 'projects/trabzon',
  cover: 'trabzon.jpeg',
  detailPath: '/projelerimiz/trabzon-eyof-yuzme-havuzu'
}

/**
 * Referans projeler — sıralama sabittir, değiştirilmemelidir
 */
export const referenceProjects = [
  {
    id: 'akfirat-f2-evleri',
    name: 'F-2 Evleri / Akfırat-Tuzla',
    location: 'Tuzla / İstanbul',
    year: 1900,
    tonnage: 1620,
    image: getImage('project/akfirat-f-2-evleri'),
    verifiedLocation: 'Akfırat / Tuzla',
    slug: 'f2-evleri-akfirat-tuzla',
    photoFolder: 'projects/f2-evleri',
    cover: 'akfirat_f_2_evleri.jpeg',
    detailPath: '/projelerimiz/f2-evleri-akfirat-tuzla'
  },
  {
    id: 'ataturk-havalimani-hangar',
    name: 'Atatürk Havalimanı Uçak Bakım Hangar Binası',
    location: 'Yeşilköy / İstanbul',
    year: 1900,
    tonnage: 220,
    image: getImage('project/ataturk-havalimani'),
    verifiedLocation: 'Yeşilköy / İstanbul',
    slug: 'ataturk-havalimani-ucak-bakim-hangari',
    photoFolder: 'projects/ataturk-havalimani',
    cover: 'ataturk_havalimani.jpeg',
    detailPath: '/projelerimiz/ataturk-havalimani-ucak-bakim-hangari'
  },
  {
    id: 'tirsan-treyler-fabrika',
    name: 'Tırsan Treyler Fabrika Binası',
    location: 'Adapazarı / Sakarya',
    year: 1900,
    tonnage: 220,
    image: getImage('project/tirsan'),
    verifiedLocation: null,
    slug: 'tirsan-treyler-fabrika-binasi',
    photoFolder: 'projects/tirsan',
    cover: 'tirsan.jpeg',
    detailPath: '/projelerimiz/tirsan-treyler-fabrika-binasi'
  },
  {
    id: 'oz-treyler-fabrika',
    name: 'Öz Treyler Fabrika Binası',
    location: 'Gebze / Kocaeli',
    year: 1900,
    tonnage: 250,
    image: getImage('project/oz-treyler'),
    verifiedLocation: null,
    slug: 'oz-treyler-fabrika-binasi',
    photoFolder: 'projects/oz-treyler',
    cover: 'oz_treyler.jpeg',
    detailPath: '/projelerimiz/oz-treyler-fabrika-binasi'
  },
  {
    id: 'kutahya-dpu-olimpik-havuz',
    name: 'Dumlupınar Üniversitesi Tam Olimpik Yüzme Havuzu',
    location: 'Merkez / Kütahya',
    year: 1900,
    tonnage: 340,
    image: getImage('project/kutahya-dpu'),
    verifiedLocation: null,
    slug: 'dumlupinar-universitesi-olimpik-yuzme-havuzu',
    photoFolder: 'projects/dumlupinar-havuz',
    cover: 'kutahya_dpu.jpeg',
    detailPath: '/projelerimiz/dumlupinar-universitesi-olimpik-yuzme-havuzu'
  },
  {
    id: 'karsu-masukiye-soguk-hava',
    name: 'Soğuk Hava Deposu',
    location: 'Maşukiye / İzmit',
    year: 1900,
    tonnage: 130,
    image: getImage('project/masukiye'),
    verifiedLocation: null,
    slug: 'soguk-hava-deposu',
    photoFolder: 'projects/soguk-hava-deposu',
    cover: 'masukiye.jpeg',
    detailPath: '/projelerimiz/soguk-hava-deposu'
  },
  {
    id: 'tekirdag-yari-olimpik-havuz',
    name: 'Yarı Olimpik Yüzme Havuzu – Tekirdağ',
    location: 'Süleymanpaşa / Tekirdağ',
    year: 1900,
    tonnage: 350,
    image: getImage('project/tekirdag'),
    verifiedLocation: 'Tekirdağ',
    slug: 'tekirdag-yari-olimpik-yuzme-havuzu',
    photoFolder: 'projects/tekirdag-havuz',
    cover: 'tekirdag.jpeg',
    detailPath: '/projelerimiz/tekirdag-yari-olimpik-yuzme-havuzu'
  },
  {
    id: 'bafra-yari-olimpik-havuz',
    name: 'Yarı Olimpik Yüzme Havuzu – Samsun',
    location: 'Bafra / Samsun',
    year: 1900,
    tonnage: 280,
    image: getImage('project/bafra', 1600, 900),
    verifiedLocation: 'Samsun',
    slug: 'samsun-yari-olimpik-yuzme-havuzu',
    photoFolder: 'projects/samsun-havuz',
    cover: 'bafra.jpeg',
    detailPath: '/projelerimiz/samsun-yari-olimpik-yuzme-havuzu'
  }
]

/**
 * Galeri verisi
 */
export const galleryData = {
  image: getImage('project/galeri'),
  title: 'GALERİ',
  subtitle: 'TÜM İŞLERİMİZİ KEŞFEDİN',
  galleryPath: '/galerimiz'
}

/**
 * Detay sayfaları için 9 ana projenin sabit sırası:
 * öne çıkan proje + 8 referans proje
 */
export const allProjects = [featuredProject, ...referenceProjects]
