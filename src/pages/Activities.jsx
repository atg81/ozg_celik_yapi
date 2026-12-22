import './Activities.css'
import ResponsiveImage from '../components/ResponsiveImage'
import { getImage } from '../data/images'

/* ─── HİZMET VERİLERİ ─── */
const SERVICES_TOP = [
  {
    number: '01',
    title: 'PROJE',
    description:
      'Yapısal çelik projelerinde ihtiyaç analizi, statik hesaplama ve teknik çizim süreçlerini yürütüyoruz. Her projeyi yapının kullanım amacına ve sahaya uygun olarak planlıyoruz.',
  },
  {
    number: '02',
    title: 'TASARIM',
    description:
      'Çelik yapıların detay tasarımını, bağlantı noktalarını ve imalat çizimlerini hazırlıyoruz. Fonksiyonel gereksinimleri ve taşıyıcı sistem performansını bir arada değerlendiriyoruz.',
  },
]

const SERVICE_FEATURED = {
  number: '03',
  title: 'İMALAT',
  description:
    'Çelik konstrüksiyon elemanlarının kesim, kaynak, delme ve yüzey işlemlerini kendi üretim tesisimizde gerçekleştiriyoruz. Proje gereksinimlerine uygun imalat süreçleri yürütüyoruz.',
  tags: ['Kesim & Kaynak', 'Kumlama', 'Boyama', 'Kalite Kontrol'],
  image: getImage('faaliyet/faaliyet'),
}

const SERVICES_BOTTOM = [
  {
    number: '04',
    title: 'MONTAJ',
    description:
      'Üretilen çelik elemanların sahada güvenli ve planlı biçimde montajını gerçekleştiriyoruz. Deneyimli ekibimizle montaj süreçlerini zamanında tamamlıyoruz.',
  },
  {
    number: '05',
    title: 'ÇATI - CEPHE KAPLAMALARI',
    description:
      'Çelik yapıların çatı ve cephe kaplama uygulamalarını, yapının ihtiyaçlarına uygun malzeme ve tekniklerle gerçekleştiriyoruz.',
  },
  {
    number: '06',
    title: 'İNŞAAT TAAHHÜT İŞLERİ',
    description:
      'Temel ve betonarme işlerinden çelik yapı uygulamalarına kadar inşaat taahhüt hizmetleri sunuyor, projelerin bütünlüklü yönetimini sağlıyoruz.',
  },
  {
    number: '07',
    title: 'ANAHTAR TESLİM ÇELİK TESİSLER',
    description:
      'Projeden imalata, montajdan son kontrole kadar tüm süreçleri üstlenerek anahtar teslim çelik tesis çözümleri sunuyoruz.',
  },
]

/* ─── SEKTÖR VERİLERİ ─── */
const SECTORS = [
  {
    name: 'Çok Katlı Çelik Yapılar',
    desc: 'Yüksek katlı yapılarda çelik taşıyıcı sistemler, hızlı inşaat süreci ve geniş açıklık gereksinimlerine etkin çözümler sunar.',
  },
  {
    name: 'Metro İstasyonları',
    desc: 'Yeraltı ve yer üstü metro istasyonlarında çelik konstrüksiyon, dayanıklılık ve montaj hızı açısından tercih edilen bir yapı sistemidir.',
  },
  {
    name: 'Otoparklar',
    desc: 'Açık ve kapalı otopark yapılarında çelik sistemler, geniş açıklıklar ve hızlı yapım süreçleriyle alan verimliliği sağlar.',
  },
  {
    name: 'Endüstriyel Tesisler',
    desc: 'Üretim hatları, depolama alanları ve lojistik yapılarda çelik konstrüksiyon, esneklik ve geniş iç hacimler sunar.',
  },
  {
    name: 'Fabrika Binaları',
    desc: 'Fabrika yapılarında çelik taşıyıcı sistemler, ağır yüklere dayanıklı ve fonksiyonel üretim alanları oluşturur.',
  },
  {
    name: 'Küçük Sanayi Siteleri',
    desc: 'Seri üretim mantığıyla tasarlanan çelik yapılar, küçük sanayi sitelerinde ekonomik ve hızlı çözümler sunar.',
  },
  {
    name: 'Sosyal Konutlar',
    desc: 'Toplu konut projelerinde çelik konstrüksiyon, hızlı inşaat ve standart modüler üretim avantajı sağlar.',
  },
  {
    name: 'Spor Salonları',
    desc: 'Geniş açıklıklı spor tesislerinde çelik taşıyıcı sistemler, kolonsuz iç mekanlar ve esnek tasarım olanakları sunar.',
  },
  {
    name: 'Otobüs Terminalleri',
    desc: 'Terminal yapılarında çelik sistemler, büyük açıklıklar ve yüksek tavanlı, işlevsel ulaşım alanları oluşturur.',
  },
  {
    name: 'Restoranlar',
    desc: 'Restoran yapılarında çelik konstrüksiyon, özgün mimari tasarımların uygulanmasında esneklik sağlar.',
  },
  {
    name: 'Kültür Merkezleri',
    desc: 'Kültür ve sanat yapılarında çelik sistemler, geniş sergileme alanları ve estetik cephe çözümleri sunar.',
  },
  {
    name: 'Tarım ve Endüstri Yapıları',
    desc: 'Sera, ahır ve tarımsal depolama tesislerinde çelik yapı, dayanıklılık ve kolay bakım avantajı sağlar.',
  },
  {
    name: 'Okullar',
    desc: 'Eğitim yapılarında çelik konstrüksiyon, deprem güvenliği ve hızlı yapım süreci açısından öne çıkar.',
  },
  {
    name: 'Çelik Köprüler',
    desc: 'Yaya ve araç köprülerinde çelik taşıyıcı sistemler, uzun açıklıklar ve yüksek dayanım gereksinimine yanıt verir.',
  },
  {
    name: 'Havaalanı Benzeri Yapılar',
    desc: 'Terminal ve hangar yapılarında çelik konstrüksiyon, büyük ölçekli açıklıklar ve yüksek tavanlı mekanlar oluşturur.',
  },
  {
    name: 'Emniyet Binaları',
    desc: 'Kamu güvenlik yapılarında çelik sistemler, dayanıklı ve hızlı inşa edilebilen güvenli yapılar sunar.',
  },
  {
    name: 'Çelik Çatılar',
    desc: 'Mevcut veya yeni yapılar için çelik çatı sistemleri, hafiflik, dayanıklılık ve geniş açıklık avantajı sağlar.',
  },
  {
    name: 'Mezbahalar',
    desc: 'Gıda işleme tesislerinde çelik yapı, hijyen gereksinimlerine uygun temiz ve dayanıklı iç mekanlar oluşturur.',
  },
  {
    name: 'Hastaneler',
    desc: 'Sağlık yapılarında çelik konstrüksiyon, deprem performansı ve hızlı yapım süreçleriyle kritik ihtiyaçlara cevap verir.',
  },
  {
    name: 'Benzin İstasyonları',
    desc: 'Akaryakıt istasyonlarında çelik kanopi ve yapılar, hızlı montaj ve standart üretim avantajı sunar.',
  },
  {
    name: 'Katlı Garajlar',
    desc: 'Çok katlı otopark yapılarında çelik sistemler, büyük açıklıklar ve yüksek araç kapasitesi sağlar.',
  },
  {
    name: 'Villalar',
    desc: 'Konut projelerinde hafif çelik yapı sistemleri, hızlı inşaat süreci ve modern mimari uygulamalar sunar.',
  },
  {
    name: 'Showroomlar',
    desc: 'Ticari sergileme alanlarında çelik konstrüksiyon, geniş vitrin cepheleri ve esnek iç mekan düzeni sağlar.',
  },
  {
    name: 'Galeri ve Sergi Salonları',
    desc: 'Sergi yapılarında çelik taşıyıcı sistemler, kolonsuz geniş alanlar ve özgün tasarım uygulamalarına olanak tanır.',
  },
  {
    name: 'Depolar ve Antrepolar',
    desc: 'Depolama tesislerinde çelik yapı, geniş iç hacimler ve yüksek raf sistemlerine uygun taşıyıcı çözümler sunar.',
  },
]

export default function Activities() {
  return (
    <main className="activities-page">
      {/* ═══ 1. KAPAK ALANI ═══ */}
      <section className="activities-hero" aria-label="Faaliyet Alanları Kapak">
        <div className="activities-hero-container">
          {/* Sol: Başlık + Açıklama */}
          <div className="activities-hero-content">
            <span className="activities-hero-tag">
              KAPSAMLI MÜHENDİSLİK DİSİPLİNLERİ
            </span>
            <h1 className="activities-hero-title">FAALİYET ALANLARI</h1>
            <p className="activities-hero-desc">
              ÖZG ÇELİK YAPI olarak proje ve tasarımdan imalata, montajdan çatı
              ve cephe kaplamalarına kadar yapısal çelik alanında kapsamlı
              çözümler sunuyoruz. Uzman kadromuz ve üretim altyapımızla farklı
              sektörlerin ihtiyaçlarına uygun, güvenilir ve nitelikli çelik yapı
              uygulamaları gerçekleştiriyoruz.
            </p>
          </div>

          {/* Sağ: Tesis bilgi paneli */}
          <aside className="activities-hero-panel">
            <div className="activities-panel-title">FABRİKASYON ALANI</div>
            <div className="activities-panel-items">
              <div className="activities-panel-item">
                <span className="activities-panel-label">KAPALI ALAN</span>
                <span className="activities-panel-value">
                  1.000 <span>m²</span>
                </span>
              </div>
              <div className="activities-panel-item">
                <span className="activities-panel-label">AÇIK ALAN</span>
                <span className="activities-panel-value">
                  600 <span>m²</span>
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ═══ 2. ANA HİZMETLERİMİZ ═══ */}
      <section
        className="activities-services"
        aria-label="Ana Hizmetlerimiz"
      >
        <div className="activities-services-container">
          <header className="activities-services-header">
            <h2 className="activities-services-title">ANA HİZMETLERİMİZ</h2>
            <p className="activities-services-subtitle">
              Yapısal çelik projelerinin her aşamasında, tasarımdan uygulamaya
              uzanan uzmanlığımızla ihtiyaçlara uygun çözümler geliştiriyoruz.
            </p>
          </header>

          {/* Üst sıra: Proje + Tasarım (küçük) + İmalat (büyük featured) */}
          <div className="activities-services-top">
            {SERVICES_TOP.map((svc) => (
              <article key={svc.number} className="activities-service-card">
                <span className="activities-service-number">{svc.number}</span>
                <h3 className="activities-service-title">{svc.title}</h3>
                <p className="activities-service-desc">{svc.description}</p>
              </article>
            ))}

            {/* İMALAT — Featured / Geniş */}
            <article className="activities-service-featured">
              <div className="activities-featured-content">
                <span className="activities-featured-number">
                  {SERVICE_FEATURED.number}
                </span>
                <h3 className="activities-featured-title">
                  {SERVICE_FEATURED.title}
                </h3>
                <p className="activities-featured-desc">
                  {SERVICE_FEATURED.description}
                </p>
                <div className="activities-featured-tags">
                  {SERVICE_FEATURED.tags.map((tag) => (
                    <span key={tag} className="activities-featured-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="activities-featured-image-wrapper">
                <ResponsiveImage
                  image={SERVICE_FEATURED.image}
                  sizes="min(57vw, 840px)"
                  alt="ÖZG ÇELİK YAPI imalat tesisinde çelik elemanların kaynak işlemi"
                  className="activities-featured-image"
                  loading="lazy"
                />
              </div>
            </article>
          </div>

          {/* Alt sıra: Montaj, Çatı-Cephe, İnşaat Taahhüt, Anahtar Teslim */}
          <div className="activities-services-bottom">
            {SERVICES_BOTTOM.map((svc) => (
              <article key={svc.number} className="activities-service-card">
                <span className="activities-service-number">{svc.number}</span>
                <h3 className="activities-service-title">{svc.title}</h3>
                <p className="activities-service-desc">{svc.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ AYIRICI ═══ */}
      <div className="activities-divider" />

      {/* ═══ 3. UYGULAMA VE UZMANLIK SEKTÖRLERİ ═══ */}
      <section
        className="activities-sectors"
        aria-label="Uygulama ve Uzmanlık Sektörleri"
      >
        <div className="activities-sectors-container">
          <header className="activities-sectors-header">
            <h2 className="activities-sectors-title">
              UYGULAMA VE UZMANLIK SEKTÖRLERİ
            </h2>
            <p className="activities-sectors-subtitle">
              Farklı yapı türlerinde çelik konstrüksiyon deneyimimizle, her
              sektörün özgün ihtiyaçlarına uygun yapısal çözümler sunuyoruz.
            </p>
          </header>

          <div className="activities-sectors-grid">
            {SECTORS.map((sector, idx) => {
              const num = String(idx + 1).padStart(2, '0')
              return (
                <article key={num} className="activities-sector-card">
                  <span className="activities-sector-number">{num}</span>
                  <h3 className="activities-sector-name">{sector.name}</h3>
                  <p className="activities-sector-desc">{sector.desc}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
