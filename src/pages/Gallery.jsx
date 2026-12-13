import { useMemo } from 'react'
import { Link } from 'react-router'
import PhotoGrid from '../components/PhotoGrid'
import { galleryData } from '../data/projects'
import { galleryProjects, generalGallery } from '../data/gallery'
import { getPhoto, getPhotos } from '../data/photos'
import './Gallery.css'

const pad = (n) => String(n).padStart(2, '0')
const formatTonnage = (t) => `${t.toLocaleString('tr-TR')} TON`
const GENERAL_TITLE = 'GENEL GALERİ'

// Kapak, ilk ekranı (ekran yüksekliği − navbar) "object-fit: cover" ile doldurur.
// Dikey ekranlarda görsel yüksekliğe göre büyütüldüğü için gereken genişlik
// ekran genişliğinden fazladır: max(ekran genişliği, alan yüksekliği × görsel oranı).
// 85px = index.css'teki --navbar-height (sizes içinde CSS değişkeni kullanılamaz).
const coverSizes = (photo) =>
  `max(100vw, calc((100vh - 85px) * ${(photo.width / photo.height).toFixed(4)}))`

/**
 * Galerimiz sayfası — /galerimiz
 * Ek projeler sırayla ayrı bölümlerde, ardından genel galeri gösterilir.
 */
export default function Gallery() {
  // Fotoğrafı olmayan bölümler (ör. boş klasör) gösterilmez
  const sections = useMemo(
    () =>
      galleryProjects
        .map((project) => ({ ...project, photos: getPhotos(project.photoFolder, project.name) }))
        .filter((project) => project.photos.length > 0),
    []
  )
  const generalPhotos = useMemo(() => getPhotos(generalGallery.photoFolder, 'Genel galeri'), [])
  const cover = getPhoto('project', 'galeri.jpeg')

  const scrollToSection = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="gallery-page">
      {/* ─── 1. ÜST BÖLÜM ─── */}
      <section className="gallery-hero">
        {cover && (
          <img
            className="gallery-hero-bg"
            src={cover.src}
            srcSet={cover.srcSet}
            sizes={coverSizes(cover)}
            width={cover.width}
            height={cover.height}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        )}
        <div className="gallery-hero-overlay" aria-hidden="true" />

        <div className="gallery-hero-container">
          <Link to="/projelerimiz" className="gallery-hero-back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            PROJELERİMİZ
          </Link>

          <h1 className="gallery-hero-title">GALERİMİZ</h1>
          <p className="gallery-hero-subtitle">{galleryData.subtitle}</p>

          {/* Bölümlere hızlı geçiş */}
          <nav className="gallery-hero-nav" aria-label="Galeri bölümleri">
            {sections.map((section, i) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => scrollToSection(e, section.id)}
                className="gallery-hero-chip"
              >
                <span className="gallery-hero-chip-no">{pad(i + 1)}</span>
                {section.name}
              </a>
            ))}
            {generalPhotos.length > 0 && (
              <a
                href={`#${generalGallery.id}`}
                onClick={(e) => scrollToSection(e, generalGallery.id)}
                className="gallery-hero-chip gallery-hero-chip--general"
              >
                {GENERAL_TITLE}
              </a>
            )}
          </nav>
        </div>
      </section>

      {/* ─── 2. PROJE BÖLÜMLERİ ─── */}
      {sections.map((section, i) => (
        <section
          key={section.id}
          id={section.id}
          className="gallery-section"
          aria-labelledby={`${section.id}-title`}
        >
          <div className="gallery-container">
            <div className="gallery-section-head">
              <div className="gallery-section-heading">
                <span className="gallery-section-no">{pad(i + 1)}</span>
                <h2 id={`${section.id}-title`} className="gallery-section-title">
                  {section.name}
                </h2>
              </div>
              <div className="gallery-section-tags">
                <span className="gallery-section-tonnage">
                  <span className="gallery-section-tonnage-label">TOPLAM TONAJ</span>
                  {formatTonnage(section.tonnage)}
                </span>
                <span className="gallery-section-count">{section.photos.length} FOTOĞRAF</span>
              </div>
            </div>

            <PhotoGrid photos={section.photos} title={section.name} />
          </div>
        </section>
      ))}

      {/* ─── 3. GENEL GALERİ ─── */}
      {generalPhotos.length > 0 && (
        <section
          id={generalGallery.id}
          className="gallery-section gallery-section--general"
          aria-labelledby="genel-galeri-title"
        >
          <div className="gallery-container">
            <div className="gallery-section-head">
              <div className="gallery-section-heading">
                <h2 id="genel-galeri-title" className="gallery-section-title">
                  {GENERAL_TITLE}
                </h2>
              </div>
              <div className="gallery-section-tags">
                <span className="gallery-section-count">{generalPhotos.length} FOTOĞRAF</span>
              </div>
            </div>

            <PhotoGrid photos={generalPhotos} title="Genel Galeri" />
          </div>
        </section>
      )}
    </main>
  )
}
