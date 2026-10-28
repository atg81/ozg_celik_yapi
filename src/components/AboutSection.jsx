import logoImg from '../assets/images/logo/özg_celik_yapi_logo_kapali.png'
import ortaImg from '../assets/images/ana_sayfa/orta.jpeg'
import sonImg from '../assets/images/ana_sayfa/son.jpeg'
import './AboutSection.css'

export default function AboutSection() {
  return (
    <div id="hakkimizda" className="about-section-wrapper">
      {/* 1. EKRAN — KURULUŞ VE GEÇMİŞ */}
      <section className="about-screen screen-1">
        <div className="about-container">
          <div className="about-grid text-left">
            <div className="about-text-content">
              <div className="section-meta">
                <span className="section-number">01</span>
                <span className="section-meta-divider">/</span>
                <span className="section-meta-title">KURULUŞ VE GEÇMİŞ</span>
              </div>
              <h2 className="about-heading">HAKKIMIZDA</h2>
              <div className="heading-underline"></div>

              <p className="about-paragraph">
                Çelik Konstrüksiyon alanında uzman ve tecrübe sahibi, firmamızın kurucusu Sayın Hikmet ÜNAL'ın 1980'li yılların ortalarında başladığı yapısal çelik sektöründeki çalışmaları 1997 yılında şirketleşmiş ve günümüze kadar devam etmiştir.
              </p>

              <p className="about-paragraph">
                2026 yılı itibariyle firmamız, Sayın Özgür ÜNAL'ın öncülüğünde ÖZG ÇELİK YAPI olarak aktif biçimde faaliyetlerine devam etmektedir.
              </p>
            </div>

            <div className="about-visual-content logo-visual">
              <img
                src={logoImg}
                alt="ÖZG ÇELİK YAPI Logo"
                className="about-logo-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. EKRAN — TECRÜBE VE ÜRETİM GÜCÜ */}
      <section className="about-screen screen-2">
        <div className="about-container">
          <div className="about-grid image-left">
            <div className="about-visual-content image-visual">
              <div className="image-wrapper">
                <img
                  src={ortaImg}
                  alt="ÖZG ÇELİK YAPI Üretim ve Proje Saha Çalışması"
                  className="about-feature-img"
                />
              </div>
            </div>

            <div className="about-text-content">
              <div className="section-meta">
                <span className="section-number">02</span>
                <span className="section-meta-divider">/</span>
                <span className="section-meta-title">TECRÜBE VE ÜRETİM GÜCÜ</span>
              </div>

              <h3 className="sub-heading">Yarınların Büyük Yapısal Çelik Projelerine Hizmet Ediyoruz</h3>
              <div className="heading-underline"></div>

              <p className="about-paragraph">
                Firmamız, dinamik, uzman ve tecrübeli kadrosuyla Türkiye başta olmak üzere Avrupa ve Ortadoğu ülkelerinde büyük projelerin altına imzasını atmış yapısal çelik sektöründe uzman kuruluşlardan birisidir. Bu güne kadar 100'ü aşkın projede mükemmelliyetçi bir biçimde faaliyet göstermiştir.
              </p>

              <p className="about-paragraph">
                Düzce-Merkez İlçesi'nde bulunan firmamız 1.000m2 kapalı ve 600m2 açık çalışma alanına sahip üretim tesislerinde ayda 350 ton çelik işleme kapasitesine sahip uzmanlaşmış insan kaynakları ile teknolojiyi her noktası ile yakalamış makine ve teçhizat yatırımları ile yarınların büyük yapısal çelik projelerine hizmet verebilecek güçlü ve güvenilir bir firmadır.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EKRAN — FAALİYETLER VE İNSANA DEĞER */}
      <section className="about-screen screen-3">
        <div className="about-container">
          <div className="about-grid text-left">
            <div className="about-text-content">
              <div className="section-meta">
                <span className="section-number">03</span>
                <span className="section-meta-divider">/</span>
                <span className="section-meta-title">FAALİYETLER VE İNSANA DEĞER</span>
              </div>

              <h3 className="sub-heading">Güvenle Yükselen Yapısal Çelik Çözümleri</h3>
              <div className="heading-underline"></div>

              <p className="about-paragraph">
                Endüstriyel sanayi tesisleri, fabrika binaları, depo, antrepolar, uçak bakım hangar binaları, askeri tesisler, havaalanları, iş ve alışveriş merkezleri, okul, hastane, kapalı spor salonları, stadyumlar, olimpik yüzme havuzları, çok katlı yapılar ile ilgili tüm projeleri ihtiyaçlara uygun olarak gerçekleştiren firmamız, çağımızın hızla gelişen değişen teknolojisini güvenle birleştirmiştir.
              </p>

              <p className="about-paragraph">
                Firmamız personeli her projenin yeni bir müşteri potansiyeli olduğunu bilir ve iş veren memnuniyetini ön planda tutarak <strong className="highlight-tag">‘İNSANA DEĞER VEREN YAPI ANLAYIŞI’</strong> ile çözümler sunmaktadır.
              </p>

              <div className="quote-badge">
                <span className="quote-badge-text">“İNSANA DEĞER VEREN YAPI ANLAYIŞI”</span>
              </div>
            </div>

            <div className="about-visual-content image-visual">
              <div className="image-wrapper">
                <img
                  src={sonImg}
                  alt="ÖZG ÇELİK YAPI İnsana Değer Veren Yapı Anlayışı"
                  className="about-feature-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
