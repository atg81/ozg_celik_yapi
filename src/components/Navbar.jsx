import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { LOGO } from '../data/images'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'ANA SAYFA', to: '/' },
  { id: 'values', label: 'İLKELERİMİZ DEĞERLERİMİZ', to: '/ilkelerimiz-ve-degerlerimiz' },
  { id: 'projects', label: 'PROJELER', to: '/projelerimiz' },
  { id: 'services', label: 'FAALİYET ALANLARI', to: '/faaliyet-alanlari' },
  { id: 'references', label: 'REFERANSLAR', to: '/referanslarimiz' },
  { id: 'contact', label: 'İLETİŞİM', to: '/iletisim' }
]

const MENU_ID = 'navbar-menu'
// Masaüstü görünümünün başladığı genişlik (Navbar.css'teki hamburger sınırı: 1100px)
const DESKTOP_QUERY = '(min-width: 1101px)'

export default function Navbar({ onTeklifClick, teklifBtnRef }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const toggleRef = useRef(null)

  // Adres değişince (menü bağlantısı, logo, tarayıcının geri / ileri tuşları) menü kapanır
  const { key } = useLocation()
  const [lastKey, setLastKey] = useState(key)
  if (key !== lastKey) {
    setLastKey(key)
    setIsMenuOpen(false)
  }

  const closeMenu = () => setIsMenuOpen(false)

  // ── Menü açıkken: ESC ile ve masaüstü genişliğine geçince kapanır ──
  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setIsMenuOpen(false)
      toggleRef.current?.focus()
    }
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const handleWidthChange = (e) => {
      if (e.matches) setIsMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    desktop.addEventListener('change', handleWidthChange)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', handleWidthChange)
    }
  }, [isMenuOpen])

  // Klavye odağı navbar'dan sayfaya geçerse menü sayfanın üstünde açık kalmaz
  const handleBlur = (e) => {
    if (isMenuOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) closeMenu()
  }

  const handleTeklifClick = () => {
    closeMenu()
    onTeklifClick()
  }

  return (
    <header
      className={`navbar-header${isMenuOpen ? ' navbar-header--open' : ''}`}
      onBlur={handleBlur}
    >
      {/* Mobil menü açıkken sayfanın üstündeki perde (dışarı dokununca menü kapanır) */}
      <div className="navbar-backdrop" onClick={closeMenu} aria-hidden="true" />

      <div className="navbar-container">
        {/* Sol Bölüm: Logo */}
        <Link
          to="/"
          className="navbar-brand"
          aria-label="ÖZG ÇELİK YAPI Ana Sayfa"
          onClick={closeMenu}
        >
          <img
            src={LOGO.src}
            width={LOGO.width}
            height={LOGO.height}
            alt="ÖZG ÇELİK YAPI Logo"
            className="navbar-logo"
          />
        </Link>

        {/* Hamburger — yalnızca 1100px ve altında görünür */}
        <button
          type="button"
          className="navbar-toggle"
          ref={toggleRef}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls={MENU_ID}
          aria-label={isMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
        >
          <span className="navbar-toggle-bars" aria-hidden="true" />
        </button>

        {/* Orta Bölüm: Navigasyon Menüsü */}
        <nav id={MENU_ID} className="navbar-nav-wrapper" aria-label="Ana menü">
          <ul className="navbar-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="navbar-item">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sağ Bölüm: Teklif Al Butonu */}
        <div className="navbar-cta">
          <button
            type="button"
            className="btn-teklif"
            ref={teklifBtnRef}
            onClick={handleTeklifClick}
            aria-haspopup="dialog"
          >
            TEKLİF AL
          </button>
        </div>
      </div>
    </header>
  )
}
