import './Principles.css'

import heroImage from '../assets/images/ilkeler_degerler/üst.jpeg'
import guvenilirlikImage from '../assets/images/ilkeler_degerler/guvenilirlik.jpeg'
import insanaSaygiImage from '../assets/images/ilkeler_degerler/insana_saygi.jpeg'
import sayginlikImage from '../assets/images/ilkeler_degerler/sayginlik.jpeg'
import kaliteImage from '../assets/images/ilkeler_degerler/kalite.jpeg'

const PRINCIPLES_DATA = [
  {
    number: '01',
    title: 'GÜVENİLİRLİK',
    description:
      'Projelerimizin her aşamasında verdiğimiz sözlerin arkasında duruyor, iş ortaklarımızla uzun vadeli ve güvene dayalı ilişkiler kuruyoruz. Planlama, üretim ve uygulama süreçlerinde disiplinli çalışma anlayışımızla güvenilir çözümler sunuyoruz.',
    image: guvenilirlikImage,
    alt: 'ÖZG ÇELİK YAPI - Güvenilirlik'
  },
  {
    number: '02',
    title: 'İNSANA SAYGI',
    description:
      'Başarının yalnızca ortaya çıkan yapıyla değil, o yapıyı hayata geçiren insanlarla mümkün olduğuna inanıyoruz. Çalışanlarımızın, iş ortaklarımızın ve müşterilerimizin değerini gözeten bir çalışma kültürünü benimsiyoruz.',
    image: insanaSaygiImage,
    alt: 'ÖZG ÇELİK YAPI - İnsana Saygı'
  },
  {
    number: '03',
    title: 'SAYGINLIK',
    description:
      'Yıllar içinde oluşturduğumuz kurumsal saygınlığı her projemizde korumayı temel sorumluluklarımızdan biri olarak görüyoruz. İşimize gösterdiğimiz özen, profesyonel yaklaşımımız ve müşterilerimizle kurduğumuz ilişkiler bu anlayışın temelini oluşturuyor.',
    image: sayginlikImage,
    alt: 'ÖZG ÇELİK YAPI - Saygınlık'
  },
  {
    number: '04',
    title: 'ÜSTÜN KALİTE',
    description:
      'Gerçekleştirdiğimiz her işte yüksek kalite standartlarını hedefliyor, üretimden montaja kadar tüm süreçlerde teknik gerekliliklere ve işçilik kalitesine önem veriyoruz. Amacımız yalnızca bir yapı üretmek değil, uzun yıllar güvenle hizmet edecek çözümler ortaya koymaktır.',
    image: kaliteImage,
    alt: 'ÖZG ÇELİK YAPI - Üstün Kalite'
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
            <img
              src={heroImage}
              alt="ÖZG ÇELİK YAPI Çelik Yapı Mühendisliği"
              className="principles-hero-image"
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
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="principle-image"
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
