import { Link } from 'react-router'
import kapakImg from '../assets/images/kapak/kapa_5.jpeg'
import './Hero.css'

export default function Hero() {
  const handleScrollToAbout = (e) => {
    e.preventDefault()
    const aboutElement = document.getElementById('hakkimizda')
    if (aboutElement) {
      aboutElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero-section" style={{ backgroundImage: `url(${kapakImg})` }}>
      <div className="hero-overlay"></div>
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            ÖZG ÇELİK YAPI
          </h1>

          <p className="hero-description">
            Yapısal çelik sektöründeki deneyimimizi modern mühendislik çözümleriyle birleştirerek, güvenilir ve nitelikli yapılar ortaya koyuyoruz.
          </p>

          <div className="hero-actions">
            <Link to="/projelerimiz" className="btn-hero-primary">
              PROJELERİMİZİ İNCELE
            </Link>
            <a href="#hakkimizda" onClick={handleScrollToAbout} className="btn-hero-secondary">
              HAKKIMIZDA
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
