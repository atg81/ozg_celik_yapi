import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { LOGO } from '../data/images'
import './Footer.css'

// Ana sayfa kapak yazısı (Hero.jsx ile aynı metin)
const BRAND_TEXT =
  'Yapısal çelik sektöründeki deneyimimizi modern mühendislik çözümleriyle birleştirerek, güvenilir ve nitelikli yapılar ortaya koyuyoruz.'

const ABOUT_ID = 'hakkimizda'
const KVKK_PATH = '/kvkk'

const CORPORATE_LINKS = [
  { label: 'Ana Sayfa', to: '/' },
  { label: 'Hakkımızda', to: `/#${ABOUT_ID}` },
  { label: 'İlkelerimiz ve Değerlerimiz', to: '/ilkelerimiz-ve-degerlerimiz' },
  { label: 'Projelerimiz', to: '/projelerimiz' },
  { label: 'Faaliyet Alanları', to: '/faaliyet-alanlari' },
  { label: 'Referanslarımız', to: '/referanslarimiz' },
  { label: 'İletişim', to: '/iletisim' },
]

// Faaliyet Alanları sayfasındaki 7 ana hizmetin adları (Activities.jsx ile aynı, sırasıyla)
const SERVICES = [
  'PROJE',
  'TASARIM',
  'İMALAT',
  'MONTAJ',
  'ÇATI - CEPHE KAPLAMALARI',
  'İNŞAAT TAAHHÜT İŞLERİ',
  'ANAHTAR TESLİM ÇELİK TESİSLER',
]

// İletişim bilgileri (Contact.jsx ile aynı değerler)
const FACTORY_COORDS = '40.856028,31.098944'
const CONTACT = {
  title: 'Düzce Fabrika & Üretim Tesisi',
  address: 'Çerkez Taşköprü, Düzce, Türkiye',
  mapsUrl: `https://www.google.com/maps?q=${FACTORY_COORDS}`,
  phone: '+90 (534) 778 83 57',
  phoneHref: 'tel:+905347788357',
  email: 'ozgcelikozgurunal@hotmail.com',
  hours: '08:00 – 18:00',
}

const scrollToAbout = () => {
  const aboutElement = document.getElementById(ABOUT_ID)
  if (aboutElement) {
    aboutElement.scrollIntoView({ behavior: 'smooth' })
  }
}

const Icon = ({ children }) => (
  <span className="footer-contact-icon" aria-hidden="true">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  </span>
)

export default function Footer() {
  const { pathname, hash } = useLocation()

  // Başka sayfadan "Hakkımızda"ya gelindiğinde: App sayfayı en üste aldıktan sonra bölüme iner
  useEffect(() => {
    if (pathname !== '/' || hash !== `#${ABOUT_ID}`) return
    const timer = setTimeout(scrollToAbout, 0)
    return () => clearTimeout(timer)
  }, [pathname, hash])

  const handleLinkClick = (e, to) => {
    if (to === `/#${ABOUT_ID}`) {
      // Ana sayfadaysak adres değişmeden bölüme kayar (kapaktaki HAKKIMIZDA butonu gibi)
      if (pathname === '/') {
        e.preventDefault()
        scrollToAbout()
      }
      return
    }
    // Bulunulan sayfanın bağlantısı: sayfa değişmeyeceği için en üste kaydırılır
    if (to === pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">

          {/* 1. Marka */}
          <div className="footer-col footer-col--brand">
            <Link to="/" className="footer-logo-link" aria-label="ÖZG ÇELİK YAPI Ana Sayfa"
              onClick={(e) => handleLinkClick(e, '/')}>
              <img loading="lazy" src={LOGO.src} width={LOGO.width} height={LOGO.height}
                alt="ÖZG ÇELİK YAPI Logo" className="footer-logo" />
            </Link>
            <h2 className="footer-brand-title">ÖZG ÇELİK YAPI</h2>
            <p className="footer-brand-text">{BRAND_TEXT}</p>
          </div>

          {/* 2. Kurumsal */}
          <nav className="footer-col" aria-labelledby="footer-heading-corporate">
            <h2 id="footer-heading-corporate" className="footer-heading">KURUMSAL</h2>
            <ul className="footer-list">
              {CORPORATE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link" onClick={(e) => handleLinkClick(e, item.to)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 3. Mühendislik & İmalat — yalnızca bilgilendirme, bağlantı değil */}
          <div className="footer-col">
            <h2 className="footer-heading">MÜHENDİSLİK &amp; İMALAT</h2>
            <ul className="footer-list footer-services">
              {SERVICES.map((service) => (
                <li key={service} className="footer-service">{service}</li>
              ))}
            </ul>
          </div>

          {/* 4. Genel Merkez & İletişim */}
          <div className="footer-col">
            <h2 className="footer-heading">GENEL MERKEZ &amp; İLETİŞİM</h2>
            <address className="footer-contact">
              <p className="footer-contact-title">{CONTACT.title}</p>
              <ul className="footer-list footer-contact-list">
                <li className="footer-contact-item">
                  <Icon>
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </Icon>
                  <a href={CONTACT.mapsUrl} className="footer-contact-link" target="_blank" rel="noopener noreferrer"
                    aria-label={`${CONTACT.address} (Google Maps'te yeni sekmede açılır)`}>
                    {CONTACT.address}
                  </a>
                </li>
                <li className="footer-contact-item">
                  <Icon>
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" />
                  </Icon>
                  <a href={CONTACT.phoneHref} className="footer-contact-link">{CONTACT.phone}</a>
                </li>
                <li className="footer-contact-item">
                  <Icon>
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 6l-10 7L2 6" />
                  </Icon>
                  <a href={`mailto:${CONTACT.email}`} className="footer-contact-link">{CONTACT.email}</a>
                </li>
                <li className="footer-contact-item">
                  <Icon>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </Icon>
                  <span className="footer-contact-text">
                    <span className="footer-contact-label">ÇALIŞMA SAATLERİ</span>
                    {CONTACT.hours}
                  </span>
                </li>
              </ul>
            </address>
          </div>

        </div>
      </div>

      {/* Alt bölüm */}
      <div className="footer-bottom">
        <div className="footer-container footer-bottom-inner">
          <p className="footer-copyright">© 2026 ÖZG ÇELİK YAPI. Tüm hakları saklıdır.</p>
          <Link to={KVKK_PATH} className="footer-link footer-link--legal" target="_blank"
            rel="noopener noreferrer" aria-label="KVKK Aydınlatma Metni (yeni sekmede açılır)">
            KVKK Aydınlatma Metni
          </Link>
        </div>
      </div>
    </footer>
  )
}
