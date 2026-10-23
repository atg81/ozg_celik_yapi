import { useState } from 'react'
import logo from '../assets/images/logo/özg_celik_yapi_logo.png'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'ANA SAYFA' },
  { id: 'values', label: 'İLKELERİMİZ DEĞERLERİMİZ' },
  { id: 'projects', label: 'PROJELER' },
  { id: 'services', label: 'FAALİYET ALANLARI' },
  { id: 'references', label: 'REFERANSLAR' },
  { id: 'contact', label: 'İLETİŞİM' }
]

export default function Navbar({ activeItem, onNavigate, onTeklifClick, teklifBtnRef }) {
  const [internalActive, setInternalActive] = useState('home')
  const currentActive = activeItem !== undefined ? activeItem : internalActive

  const handleNavClick = (id) => {
    if (onNavigate) {
      onNavigate(id)
    } else {
      setInternalActive(id)
    }
  }

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Sol Bölüm: Logo */}
        <a
          href="#"
          className="navbar-brand"
          aria-label="ÖZG ÇELİK YAPI Ana Sayfa"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('home')
          }}
        >
          <img
            src={logo}
            alt="ÖZG ÇELİK YAPI Logo"
            className="navbar-logo"
          />
        </a>

        {/* Orta Bölüm: Navigasyon Menüsü */}
        <nav className="navbar-nav-wrapper">
          <ul className="navbar-nav">
            {NAV_ITEMS.map((item) => {
              const isActive = currentActive === item.id
              return (
                <li key={item.id} className="navbar-item">
                  <button
                    type="button"
                    className={`navbar-link ${isActive ? 'active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              )
            })}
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
