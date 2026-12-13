import { Link, NavLink } from 'react-router'
import logo from '../assets/images/logo/özg_celik_yapi_logo.png'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'ANA SAYFA', to: '/' },
  { id: 'values', label: 'İLKELERİMİZ DEĞERLERİMİZ', to: '/ilkelerimiz-ve-degerlerimiz' },
  { id: 'projects', label: 'PROJELER', to: '/projelerimiz' },
  { id: 'services', label: 'FAALİYET ALANLARI', to: '/faaliyet-alanlari' },
  { id: 'references', label: 'REFERANSLAR', to: '/referanslarimiz' },
  { id: 'contact', label: 'İLETİŞİM', to: '/iletisim' }
]

export default function Navbar({ onTeklifClick, teklifBtnRef }) {
  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Sol Bölüm: Logo */}
        <Link
          to="/"
          className="navbar-brand"
          aria-label="ÖZG ÇELİK YAPI Ana Sayfa"
        >
          <img
            src={logo}
            alt="ÖZG ÇELİK YAPI Logo"
            className="navbar-logo"
          />
        </Link>

        {/* Orta Bölüm: Navigasyon Menüsü */}
        <nav className="navbar-nav-wrapper">
          <ul className="navbar-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="navbar-item">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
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
            onClick={onTeklifClick}
            aria-haspopup="dialog"
          >
            TEKLİF AL
          </button>
        </div>
      </div>
    </header>
  )
}
