import './Principles.css'
import ResponsiveImage from '../components/ResponsiveImage'
import { getImage } from '../data/images'

// WebP kopyalar (orijinaller: images/ilkeler_degerler/)
const heroImage = getImage('ilkeler_degerler/ust', 1120, 630)

const PRINCIPLES_DATA = [
  {
    number: '01',
    title: 'GÜVENİLİRLİK',
    description:
      'Projelerimizin her aşamasında verdiğimiz sözlerin arkasında duruyor, iş ortaklarımızla uzun vadeli ve güvene dayalı ilişkiler kuruyoruz. Planlama, üretim ve uygulama süreçlerinde disiplinli çalışma anlayışımızla güvenilir çözümler sunuyoruz.',
    image: getImage('ilkeler_degerler/guvenilirlik'),
    alt: 'Vinçle yerine yerleştirilen kemerli çelik çatı makası'
  },
  {
    number: '02',
    title: 'İNSANA SAYGI',
    description:
      'Başarının yalnızca ortaya çıkan yapıyla değil, o yapıyı hayata geçiren insanlarla mümkün olduğuna inanıyoruz. Çalışanlarımızın, iş ortaklarımızın ve müşterilerimizin değerini gözeten bir çalışma kültürünü benimsiyoruz.',
    image: getImage('ilkeler_degerler/insana-saygi'),
    alt: 'Montajı süren çelik yapı kolonları'
  },
  {
    number: '03',
    title: 'SAYGINLIK',
    description:
      'Yıllar içinde oluşturduğumuz kurumsal saygınlığı her projemizde korumayı temel sorumluluklarımızdan biri olarak görüyoruz. İşimize gösterdiğimiz özen, profesyonel yaklaşımımız ve müşterilerimizle kurduğumuz ilişkiler bu anlayışın temelini oluşturuyor.',
    image: getImage('ilkeler_degerler/sayginlik'),
    alt: 'Tırla taşınan çelik kafes kiriş'
  },
  {
    number: '04',
    title: 'ÜSTÜN KALİTE',
    description:
      'Gerçekleştirdiğimiz her işte yüksek kalite standartlarını hedefliyor, üretimden montaja kadar tüm süreçlerde teknik gerekliliklere ve işçilik kalitesine önem veriyoruz. Amacımız yalnızca bir yapı üretmek değil, uzun yıllar güvenle hizmet edecek çözümler ortaya koymaktır.',
    image: getImage('ilkeler_degerler/kalite'),
    alt: 'İmalatı ve boyası tamamlanmış çelik konstrüksiyon elemanları'
  }
]

export default function Principles() {
  return (
    <main className="principles-page">
      {/* 1. KOYU LACİVERT HERO SEKTÖRÜ (#12212F FULL-WIDTH BACKDROP) */}
      <section className="principles-hero-section">
        <div className="principles-hero-container">
          <header className="principles-header">
            <div className="principles-header-meta">
              <span className="principles-header-tag">KURUMSAL DEĞERLER</span>
              <span className="principles-header-line"></span>
            </div>
            <h1 className="principles-title">İLKELERİMİZ VE DEĞERLERİMİZ</h1>
            <p className="principles-intro">
              “Mühendislik anlayışımızı yalnızca teknik yeterlilikle değil; güven, insan, saygınlık ve kaliteye verdiğimiz değerle şekillendiriyoruz.”
            </p>
          </header>

          {/* Sınırlı ve Ortalanmış Çelik Yapı Görseli */}
          <div className="principles-hero-image-wrapper">
            <ResponsiveImage
              image={heroImage}
              sizes="min(calc(100vw - 120px), 1480px)"
              alt="Mobil vinçlerle çelik kiriş montajı"
              className="principles-hero-image"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* 2. İLKELERİMİZ BÖLÜMÜ (BOUNDED CONTAINER) */}
      <div className="principles-container">
        <section className="principles-section" aria-label="İlkelerimiz Listesi">
          <div className="principles-section-header">
            <h2 className="principles-section-title">İLKELERİMİZ VE DEĞERLERİMİZ</h2>
          </div>

          <div className="principles-list">
            {PRINCIPLES_DATA.map((item) => (
              <article key={item.number} className="principle-row">
                <div className="principle-content">
                  <div className="principle-header">
                    <span className="principle-number">{item.number}</span>
                    <h3 className="principle-title">{item.title}</h3>
                  </div>
                  <p className="principle-description">{item.description}</p>
                </div>

                <div className="principle-image-wrapper">
                  <ResponsiveImage
                    image={item.image}
                    sizes="560px"
                    alt={item.alt}
                    className="principle-image"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
