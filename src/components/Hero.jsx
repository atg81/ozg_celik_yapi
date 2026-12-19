import { Link } from 'react-router'
import ResponsiveImage from './ResponsiveImage'
import { coverSizes, getImage } from '../data/images'
import './Hero.css'

// Kapak fotoğrafı (images/kapak/kapa_5.jpeg): galerideki 1.jpeg ile aynı dosya, hazır WebP kopyaları kullanılır
const COVER = getImage('gallery/general/1', 1600, 900)

export default function Hero() {
  const handleScrollToAbout = (e) => {
    e.preventDefault()
    const aboutElement = document.getElementById('hakkimizda')
    if (aboutElement) {
      aboutElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero-section">
      <ResponsiveImage
        image={COVER}
        sizes={coverSizes(COVER)}
        phone={960}
        tablet={1600}
        alt=""
        className="hero-bg"
        fetchPriority="high"
      />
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
