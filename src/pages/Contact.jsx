import QuoteRequestForm from '../components/QuoteRequestForm'
// Kapak fotoğrafı: galerideki 5.jpeg'in `npm run optimize:images` ile üretilmiş WebP kopyaları
import heroImg480 from '../assets/images/optimized/gallery/general/5-480.webp'
import heroImg960 from '../assets/images/optimized/gallery/general/5-960.webp'
import heroImg1600 from '../assets/images/optimized/gallery/general/5-1600.webp'
import './Contact.css'

// Fabrikanın gerçek konumu (enlem,boylam). Harita ve bağlantılar bu koordinattan üretilir.
const FACTORY_COORDS = '40.856028,31.098944'
const FACTORY_MAP = {
  // API anahtarı gerektirmeyen Google Maps gömme adresi
  embedUrl: `https://maps.google.com/maps?q=${FACTORY_COORDS}&z=16&output=embed`,
  viewUrl: `https://www.google.com/maps?q=${FACTORY_COORDS}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${FACTORY_COORDS}`,
}

const HERO_PHOTO = {
  src: heroImg960,
  srcSet: `${heroImg480} 480w, ${heroImg960} 960w, ${heroImg1600} 1600w`,
  width: 1600,
  height: 1204,
}
// Kapak "object-fit: cover" ile dolar; dikey ekranlarda gereken genişlik ekran genişliğinden fazladır.
// 85px = index.css'teki --navbar-height (sizes içinde CSS değişkeni kullanılamaz).
const HERO_SIZES = `max(100vw, calc((100vh - 85px) * ${(HERO_PHOTO.width / HERO_PHOTO.height).toFixed(4)}))`

const FORM_SECTION_ID = 'iletisim-formu'

const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const CONTACT_CARDS = [
  {
    title: 'TELEFON',
    value: '+90 (534) 778 83 57',
    href: 'tel:+905347788357',
    icon: (
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    ),
  },
  {
    title: 'E-POSTA',
    value: 'ozgcelikozgurunal@hotmail.com',
    href: 'mailto:ozgcelikozgurunal@hotmail.com',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 7l-10 6L2 7" />
      </>
    ),
  },
  {
    title: 'ADRES',
    value: 'Çerkez Taşköprü, Düzce, Türkiye',
    href: FACTORY_MAP.viewUrl,
    newTab: true,
    ariaLabel: "Çerkez Taşköprü, Düzce, Türkiye – Google Maps'te aç (yeni sekmede açılır)",
    icon: (
      <>
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </>
    ),
  },
]

export default function Contact() {
  const scrollToForm = (e) => {
    e.preventDefault()
    const formSection = document.getElementById(FORM_SECTION_ID)
    formSection?.scrollIntoView({ behavior: 'smooth' })
    // Klavyeyle gelenler de formdan devam edebilsin
    formSection?.focus({ preventScroll: true })
  }

  return (
    <main className="contact-page" aria-label="İletişim ve Teklif Talep Sayfası">

      {/* ─── 1. FOTOĞRAFLI ÜST ALAN ─── */}
      <section className="contact-hero" aria-labelledby="contact-hero-heading">
        <img
          className="contact-hero-bg"
          src={HERO_PHOTO.src}
          srcSet={HERO_PHOTO.srcSet}
          sizes={HERO_SIZES}
          width={HERO_PHOTO.width}
          height={HERO_PHOTO.height}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
        <div className="contact-hero-overlay" aria-hidden="true" />

        <div className="contact-hero-container">
          <p className="contact-hero-eyebrow">
            MÜHENDİSLİK HİZMETLERİ &amp; TEKNİK FİZİBİLİTE
          </p>
          <h1 id="contact-hero-heading" className="contact-hero-title">
            İLETİŞİM &amp; MÜHENDİSLİK DANIŞMANLIĞI
          </h1>
          <p className="contact-hero-desc">
            Projenizi yerinde değerlendirelim, statik fizibilite ve yaklaşık maliyet
            teklifinizi hazırlayalım. Uluslararası standartlarda ağır çelik çözümleri.
          </p>
          <a href={`#${FORM_SECTION_ID}`} onClick={scrollToForm} className="contact-hero-cta">
            BİZİMLE İLETİŞİME GEÇİN
            <svg width="16" height="16" {...ICON_PROPS} strokeWidth="2.4" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19 12 12 19 5 12" />
            </svg>
          </a>
        </div>
      </section>

      {/* ─── 2. İLETİŞİM KARTLARI ─── */}
      <section className="contact-cards-section" aria-label="İletişim Bilgileri">
        <ul className="contact-cards">
          {CONTACT_CARDS.map((card) => (
            <li key={card.title} className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">
                <svg width="24" height="24" {...ICON_PROPS}>{card.icon}</svg>
              </span>
              <div className="contact-card-body">
                <h2 className="contact-card-title">{card.title}</h2>
                <a
                  href={card.href}
                  className="contact-card-link"
                  aria-label={card.ariaLabel}
                  {...(card.newTab && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {card.value}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ─── 3. KONUM VE FORM — İKİ SÜTUN ─── */}
      <section className="contact-content-section">
        <div className="contact-content-container">

          {/* ─── SOL SÜTUN: Konum ─── */}
          <section className="contact-col" aria-labelledby="contact-location-heading">
            <h2 id="contact-location-heading" className="contact-section-title">KONUMUMUZ</h2>
            <p className="contact-section-desc">
              Fabrikamıza kolayca ulaşabilir, projelerinizi yerinde görüşmek için randevu
              alabilirsiniz.
            </p>

            <div className="contact-panel">
              <div className="contact-panel-header">
                <div>
                  <p className="contact-panel-eyebrow">FABRİKA KONUMU</p>
                  <h3 className="contact-panel-title">Düzce Fabrika &amp; Üretim Tesisi</h3>
                </div>
                <p className="contact-hours">
                  <span className="contact-hours-label">ÇALIŞMA SAATLERİ</span>
                  <span className="contact-hours-value">08:00 – 18:00</span>
                </p>
              </div>

              {/* Gömülü harita — ilk ekranın altında olduğu için gecikmeli yüklenir */}
              <div className="contact-map-frame">
                <iframe
                  className="contact-map-iframe"
                  src={FACTORY_MAP.embedUrl}
                  title="Fabrika konumu haritası – Çerkez Taşköprü, Düzce"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="contact-map-actions">
                <a
                  href={FACTORY_MAP.viewUrl}
                  className="contact-map-btn contact-map-btn--outline"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps'te aç (yeni sekmede açılır)"
                >
                  <svg width="15" height="15" {...ICON_PROPS} aria-hidden="true">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </svg>
                  GOOGLE MAPS'TE AÇ
                </a>
                <a
                  href={FACTORY_MAP.directionsUrl}
                  className="contact-map-btn contact-map-btn--primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Yol tarifi al (Google Maps yeni sekmede açılır)"
                >
                  <svg width="15" height="15" {...ICON_PROPS} aria-hidden="true">
                    <path d="M3 11l19-9-9 19-2-8-8-2z" />
                  </svg>
                  YOL TARİFİ AL
                </a>
              </div>
            </div>
          </section>

          {/* ─── SAĞ SÜTUN: Teklif Formu ─── */}
          <section
            id={FORM_SECTION_ID}
            className="contact-col contact-col--form"
            aria-labelledby="contact-form-heading"
            tabIndex={-1}
          >
            <h2 id="contact-form-heading" className="contact-section-title">İLETİŞİM FORMU</h2>
            <p className="contact-section-desc">
              Talep, soru veya proje görüşmeleriniz için bize mesaj gönderebilirsiniz.
            </p>

            <div className="contact-panel">
              <div className="contact-panel-header">
                <div>
                  <p className="contact-panel-eyebrow">RFP FORM 2026</p>
                  <h3 className="contact-panel-title">Proje Bilgi ve Teklif Talep Formu</h3>
                </div>
              </div>

              {/* Ortak form bileşeni — iki sütunlu sayfa varyantı */}
              <div className="contact-form-body">
                <QuoteRequestForm
                  idPrefix="contact"
                  variant="page"
                />
              </div>
            </div>
          </section>

        </div>
      </section>

    </main>
  )
}
