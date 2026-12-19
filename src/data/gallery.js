/**
 * Galerimiz sayfası verisi
 *
 * Bu projelerin ayrı detay sayfası yoktur; Galerimiz sayfasında
 * aşağıdaki sırayla ayrı bölümler hâlinde gösterilir.
 * photoFolder: src/assets/images/optimized/ altındaki klasör
 * (orijinaller: src/assets/images/gallery/…)
 *
 * Klasöründe fotoğraf bulunmayan bölüm sayfada gösterilmez;
 * fotoğraflar eklenip `npm run optimize:images` çalıştırıldığında kendiliğinden görünür.
 *
 * hiddenPhotos (isteğe bağlı): klasörde duran ama sayfada gösterilmeyen fotoğraflar.
 */
export const galleryProjects = [
  {
    id: 'arac-muayene-istasyonlari',
    name: '3 Adet Araç Muayene İstasyonu – Tuzla, Niksar, Tokat',
    tonnage: 210,
    photoFolder: 'gallery/muayene-tuzla-niksar-tokat'
  },
  {
    id: 'karabuk-kapali-spor-salonu',
    name: 'Karabük Kapalı Spor Salonu (2500 Kişilik)',
    tonnage: 280,
    photoFolder: 'gallery/spor-salonu-karabuk',
    // Aynı karelerin WhatsApp'tan gelen küçük kopyaları; büyük asılları zaten gösteriliyor
    hiddenPhotos: [
      'WhatsApp Image 2023-12-27 at 15.09.14_fbbe0d34.jpg.jpeg', // = 20141019_140112
      'WhatsApp Image 2023-12-27 at 15.09.15_6682ce0b.jpg.jpeg', // = 20141019_124740
      'WhatsApp Image 2023-12-27 at 15.09.17_070c42f0.jpg.jpeg'  // = 20141014_145847
    ]
  },
  {
    id: 'edremit-kapali-spor-salonu',
    name: 'Balıkesir Edremit Kapalı Spor Salonu',
    tonnage: 180,
    photoFolder: 'gallery/spor-salonu-edremit'
  },
  {
    id: 'izmir-universitesi-kapali-spor-salonu',
    name: 'İzmir Üniversitesi Kapalı Spor Salonu',
    tonnage: 100,
    photoFolder: 'gallery/spor-salonu-izmir'
  }
]

/**
 * Genel galeri — hangi projeye ait olduğu bilinmeyen fotoğraflar.
 * Proje adı, tonaj ve yapım yılı gösterilmez.
 */
export const generalGallery = {
  id: 'genel-galeri',
  photoFolder: 'gallery/general'
}
