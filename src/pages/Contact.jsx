import QuoteRequestForm from '../components/QuoteRequestForm'
import './Contact.css'

// Fabrikanın gerçek konumu (enlem,boylam). Harita ve bağlantılar bu koordinattan üretilir.
const FACTORY_COORDS = '40.856028,31.098944'
const FACTORY_MAP = {
  // API anahtarı gerektirmeyen Google Maps gömme adresi
  embedUrl: `https://maps.google.com/maps?q=${FACTORY_COORDS}&z=16&output=embed`,
  viewUrl: `https://www.google.com/maps?q=${FACTORY_COORDS}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${FACTORY_COORDS}`,
}

export default function Contact() {
  return (
    <main className="contact-page" aria-label="İletişim ve Teklif Talep Sayfası">

      {/* ─── 1. ÜST BAŞLIK ALANI ─── */}
      <section className="contact-hero" aria-labelledby="contact-hero-heading">
        <div className="contact-hero-container">
          <div className="contact-hero-left">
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
          </div>

          <div className="contact-hero-badges" aria-hidden="true">
            <span className="contact-hero-badge">
              <span className="contact-hero-badge-icon">◆</span>
              STATİK &amp; TEKLİF BİLGİLENDİRMESİ
            </span>
            <span className="contact-hero-badge">
              <span className="contact-hero-badge-icon">◆</span>
              EN 1090-2 EXC4 SERTİFİKALI İMALAT
            </span>
          </div>
        </div>
      </section>

      {/* ─── 2. ANA İÇERİK — İKİ SÜTUN ─── */}
      <section className="contact-content-section" aria-labelledby="contact-info-heading">
        <div className="contact-content-container">

          {/* ─── SOL SÜTUN: İletişim Bilgileri ─── */}
          <div className="contact-left-col">
            <p className="contact-section-eyebrow">MERKEZ &amp; ÜRETİM TESİSİ</p>
            <h2 id="contact-info-heading" className="contact-section-title">
              Bizimle İletişime Geçin
            </h2>

            {/* Lokasyon Kartı */}
            <div className="contact-location-card">
              <div className="contact-location-card-header">
                <span className="contact-location-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <h3 className="contact-location-title">Düzce Fabrika &amp; Üretim Tesisi</h3>
              </div>
              <p className="contact-location-address">Çerkez Taşköprü, Düzce, Türkiye</p>
              <p className="contact-location-desc">
                Çelik konstrüksiyon projeleriniz, üretim kapasitemiz ve teknik çözümlerimiz
                hakkında görüşmek için bizimle iletişime geçebilirsiniz.
              </p>

              <ul className="contact-info-list" aria-label="İletişim Bilgileri">
                <li className="contact-info-item">
                  <span className="contact-info-label">TELEFON HATTI</span>
                  <a href="tel:+905347788357" className="contact-info-value contact-info-link">
                    +90 (534) 778 83 57 (Pbx)
                  </a>
                </li>
                <li className="contact-info-item">
                  <span className="contact-info-label">E-POSTA</span>
                  <a href="mailto:ozgcelikozgurunal@hotmail.com" className="contact-info-value contact-info-link">
                    ozgcelikozgurunal@hotmail.com
                  </a>
                </li>
                <li className="contact-info-item">
                  <span className="contact-info-label">ÇALIŞMA SAATLERİ</span>
                  <span className="contact-info-value">
                    08:00 – 18:00
                  </span>
                </li>
              </ul>
            </div>

            {/* Fabrika Konumu Paneli */}
            <div className="contact-map-panel" aria-label="Fabrika Konumu">
              <div className="contact-map-panel-header">
                <span className="contact-map-label">FABRİKA KONUMU</span>
              </div>
              <div className="contact-map-body">
                <span className="contact-map-pin-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <span className="contact-map-location-text">Çerkez Taşköprü, Düzce</span>
              </div>

              {/* Gömülü harita — sabit yükseklikli alan, ilk ekranın altında olduğu için gecikmeli yüklenir */}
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
                  <span className="contact-map-btn-icon" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                      <path d="M15 3h6v6" />
                      <path d="M10 14L21 3" />
                    </svg>
                  </span>
                  GOOGLE MAPS'TE AÇ
                </a>
                <a
                  href={FACTORY_MAP.directionsUrl}
                  className="contact-map-btn contact-map-btn--primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Yol tarifi al (Google Maps yeni sekmede açılır)"
                >
                  <span className="contact-map-btn-icon" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 11l19-9-9 19-2-8-8-2z" />
                    </svg>
                  </span>
                  YOL TARİFİ AL
                </a>
              </div>
            </div>
          </div>

          {/* ─── SAĞ SÜTUN: Teklif Formu ─── */}
          <div className="contact-right-col">
            <div className="contact-form-panel">
              <div className="contact-form-panel-header">
                <p className="contact-form-eyebrow">RFP FORM 2026</p>
                <h2 className="contact-form-title">
                  Proje Bilgi ve Teklif Talep Formu
                </h2>
                <p className="contact-form-desc">
                  Projenizin statik verilerini, tahmini tonajını ve teknik çizimlerini
                  iletin; mühendislik ekibimiz talebinizi değerlendirsin.
                </p>
              </div>

              {/* Ortak form bileşeni — iki sütunlu sayfa varyantı */}
              <div className="contact-form-body">
                <QuoteRequestForm
                  idPrefix="contact"
                  variant="page"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

    </main>
  )
}
