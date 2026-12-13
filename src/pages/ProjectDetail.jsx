import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import PhotoGrid from '../components/PhotoGrid'
import { allProjects } from '../data/projects'
import { getPhoto, getPhotos } from '../data/photos'
import logo from '../assets/images/logo/özg_celik_yapi_logo.png'
import './ProjectDetail.css'

const pad = (n) => String(n).padStart(2, '0')
const formatTonnage = (t) => `${t.toLocaleString('tr-TR')} TON`

// Kapak, ilk ekranı (ekran yüksekliği − navbar) "object-fit: cover" ile doldurur.
// Dikey ekranlarda görsel yüksekliğe göre büyütüldüğü için gereken genişlik
// ekran genişliğinden fazladır: max(ekran genişliği, alan yüksekliği × görsel oranı).
// 85px = index.css'teki --navbar-height (sizes içinde CSS değişkeni kullanılamaz).
const coverSizes = (photo) =>
  `max(100vw, calc((100vh - 85px) * ${(photo.width / photo.height).toFixed(4)}))`

/**
 * Proje detay sayfası — /projelerimiz/:slug
 * 9 ana projenin tamamı bu tek sayfa ile gösterilir; veriler src/data/projects.js'ten gelir.
 */
export default function ProjectDetail() {
  const { slug } = useParams()
  const index = allProjects.findIndex((p) => p.slug === slug)
  const project = allProjects[index]

  const photos = useMemo(
    () => (project ? getPhotos(project.photoFolder, project.name) : []),
    [project]
  )

  // Bilinmeyen proje adresi → Projelerimiz sayfası
  if (!project) return <Navigate to="/projelerimiz" replace />

  const total = allProjects.length
  const prev = allProjects[(index - 1 + total) % total]
  const next = allProjects[(index + 1) % total]
  const cover = getPhoto('project', project.cover) ?? photos[0]

  const scrollToPhotos = (e) => {
    e.preventDefault()
    document.getElementById('proje-fotograflari')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="pd-page">
      {/* ─── 1. ÜST BÖLÜM ─── */}
      <section className="pd-hero">
        {cover && (
          <img
            className="pd-hero-bg"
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
        <div className="pd-hero-overlay" aria-hidden="true" />

        <div className="pd-hero-container">
          <img
            src={logo}
            alt="ÖZG ÇELİK YAPI"
            className="pd-hero-logo"
            width="2172"
            height="724"
          />

          <p className="pd-hero-eyebrow">
            PROJE {pad(index + 1)} <span aria-hidden="true">/</span> {pad(total)}
          </p>

          <h1 className="pd-hero-title">{project.name}</h1>

          <dl className="pd-hero-meta">
            {project.verifiedLocation && (
              <div className="pd-hero-meta-item">
                <dt className="pd-hero-meta-label">KONUM</dt>
                <dd className="pd-hero-meta-value">{project.verifiedLocation}</dd>
              </div>
            )}
            <div className="pd-hero-meta-item">
              <dt className="pd-hero-meta-label">TOPLAM TONAJ</dt>
              <dd className="pd-hero-meta-value">{formatTonnage(project.tonnage)}</dd>
            </div>
            {project.showYear && (
              <div className="pd-hero-meta-item">
                <dt className="pd-hero-meta-label">YAPIM YILI</dt>
                <dd className="pd-hero-meta-value">{project.year}</dd>
              </div>
            )}
          </dl>

          <a href="#proje-fotograflari" onClick={scrollToPhotos} className="pd-hero-scroll">
            FOTOĞRAFLARI İNCELE
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19 12 12 19 5 12" />
            </svg>
          </a>
        </div>
      </section>

      {/* ─── 2. FOTOĞRAF GALERİSİ ─── */}
      <section className="pd-gallery" id="proje-fotograflari" aria-labelledby="pd-gallery-title">
        <div className="pd-container">
          <div className="pd-section-head">
            <h2 id="pd-gallery-title" className="pd-section-title">PROJE FOTOĞRAFLARI</h2>
            <span className="pd-photo-count">{photos.length} FOTOĞRAF</span>
          </div>

          <PhotoGrid key={project.slug} photos={photos} title={project.name} />
        </div>
      </section>

      {/* ─── 3. SAYFA ALTI: PROJELER ARASI GEZİNME ─── */}
      <nav className="pd-pager" aria-label="Projeler arası gezinme">
        <div className="pd-container pd-pager-inner">
          <Link to={prev.detailPath} className="pd-pager-link pd-pager-link--prev" rel="prev">
            <span className="pd-pager-arrow" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </span>
            <span className="pd-pager-text">
              <span className="pd-pager-label">ÖNCEKİ PROJE</span>
              <span className="pd-pager-name">{prev.name}</span>
            </span>
          </Link>

          <Link to="/projelerimiz" className="pd-pager-back">
            PROJELERİMİZE DÖN
          </Link>

          <Link to={next.detailPath} className="pd-pager-link pd-pager-link--next" rel="next">
            <span className="pd-pager-text">
              <span className="pd-pager-label">SONRAKİ PROJE</span>
              <span className="pd-pager-name">{next.name}</span>
            </span>
            <span className="pd-pager-arrow" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </Link>
        </div>
      </nav>
    </main>
  )
}
