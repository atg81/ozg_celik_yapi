// Proje görselleri — Vite statik import
import trabzonImg from '../assets/images/project/trabzon.jpeg'
import akfiratImg from '../assets/images/project/akfirat_f_2_evleri.jpeg'
import ataturkImg from '../assets/images/project/ataturk_havalimani.jpeg'
import tirsanImg from '../assets/images/project/tirsan.jpeg'
import ozTreylerImg from '../assets/images/project/oz_treyler.jpeg'
import kutahyaImg from '../assets/images/project/kutahya_dpu.jpeg'
import masukiyeImg from '../assets/images/project/masukiye.jpeg'
import tekirdagImg from '../assets/images/project/tekirdag.jpeg'
import bafraImg from '../assets/images/project/bafra.jpeg'
import galeriImg from '../assets/images/project/galeri.jpeg'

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
  image: trabzonImg,
  description:
    'Trabzon\'un Ortahisar ilçesinde gerçekleştirilen Mehmet Akif Ersoy Yüzme Havuzu projesi, ÖZG ÇELİK YAPI\'nın yapısal çelik alanındaki tecrübesini yansıtan uygulamalarından biridir. Projede toplam 960 ton çelik konstrüksiyon çalışması gerçekleştirilmiştir.',
  detailPath: null // Detay sayfası henüz oluşturulmadı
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
    image: akfiratImg,
    detailPath: null
  },
  {
    id: 'ataturk-havalimani-hangar',
    name: 'Atatürk Havalimanı Uçak Bakım Hangar Binası',
    location: 'Yeşilköy / İstanbul',
    year: 1900,
    tonnage: 220,
    image: ataturkImg,
    detailPath: null
  },
  {
    id: 'tirsan-treyler-fabrika',
    name: 'Tırsan Treyler Fabrika Binası',
    location: 'Adapazarı / Sakarya',
    year: 1900,
    tonnage: 220,
    image: tirsanImg,
    detailPath: null
  },
  {
    id: 'oz-treyler-fabrika',
    name: 'Öz Treyler Fabrika Binası',
    location: 'Gebze / Kocaeli',
    year: 1900,
    tonnage: 250,
    image: ozTreylerImg,
    detailPath: null
  },
  {
    id: 'kutahya-dpu-olimpik-havuz',
    name: 'Dumlupınar Üniversitesi Tam Olimpik Yüzme Havuzu',
    location: 'Merkez / Kütahya',
    year: 1900,
    tonnage: 340,
    image: kutahyaImg,
    detailPath: null
  },
  {
    id: 'karsu-masukiye-soguk-hava',
    name: 'Soğuk Hava Deposu',
    location: 'Maşukiye / İzmit',
    year: 1900,
    tonnage: 130,
    image: masukiyeImg,
    detailPath: null
  },
  {
    id: 'tekirdag-yari-olimpik-havuz',
    name: 'Yarı Olimpik Yüzme Havuzu',
    location: 'Süleymanpaşa / Tekirdağ',
    year: 1900,
    tonnage: 350,
    image: tekirdagImg,
    detailPath: null
  },
  {
    id: 'bafra-yari-olimpik-havuz',
    name: 'Yarı Olimpik Yüzme Havuzu',
    location: 'Bafra / Samsun',
    year: 1900,
    tonnage: 280,
    image: bafraImg,
    detailPath: null
  }
]

/**
 * Galeri verisi
 */
export const galleryData = {
  image: galeriImg,
  title: 'GALERİ',
  subtitle: 'TÜM İŞLERİMİZİ KEŞFEDİN',
  galleryPath: null // Galeri sayfası henüz oluşturulmadı
}
