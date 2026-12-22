import { Link } from 'react-router'
import ResponsiveImage from '../components/ResponsiveImage'
import './Projects.css'
import { featuredProject, referenceProjects, galleryData } from '../data/projects'

// Faaliyet gösterilen proje türleri — yalnızca tanıtım amaçlıdır (bağlantı veya filtre değildir)
const PROJECT_AREAS = [
  { number: '01', title: 'YÜZME HAVUZLARI' },
  { number: '02', title: 'ÇELİK EVLER' },
  { number: '03', title: 'HANGAR BİNALARI' },
  { number: '04', title: 'FABRİKA BİNALARI' },
  { number: '05', title: 'SOĞUK HAVA DEPOLARI' },
]

// Görsellerin masaüstündeki genişliği (sayfa 1600px ile sınırlı, kenar boşlukları 60px)
const FEATURED_SIZES = 'min(calc(57vw - 95px), 810px)' // 4:3 kutuyu dolduran 3:2 fotoğraf kutudan %13 geniştir
// 16:10 kutudan daha geniş fotoğraf (ör. 16:9) kutuyu doldurmak için büyütülür
const cardSizes = ({ width, height }) =>
  `calc(min(33.3vw - 58px, 475px) * ${Math.max(1, width / height / 1.6).toFixed(3)})`
// Galeri kartı yanındaki kart kadar uzar (~455px); 4:3 fotoğraf bu yüksekliğe göre büyür
const GALLERY_CARD_SIZES = 'min(39vw, 610px)'

export default function Projects() {
  return (
    <main className="projects-page">
      {/* ─── 1. ÜST BAŞLIK BÖLÜMÜ + PROJE ALANLARI ─── */}
      <section className="projects-header-section">
        <div className="projects-header-container">
          <h1 className="projects-page-title">PROJELERİMİZ</h1>
          <p className="projects-page-description">
            Yapısal çelik sektöründeki deneyimimiz ve uzman kadromuzla, endüstriyel
            tesislerden spor yapılarına kadar farklı ölçeklerde çelik konstrüksiyon projeleri
            gerçekleştiriyoruz. Her projemizde mühendislik disiplinini, güvenilirliği
            ve kaliteli üretim anlayışını ön planda tutuyoruz.
          </p>

          <h2 className="projects-areas-heading">PROJE ALANLARIMIZ</h2>
          <ul className="projects-areas-grid">
            {PROJECT_AREAS.map((area) => (
              <li key={area.number} className="projects-area-card">
                <span className="projects-area-number">{area.number}</span>
                <h3 className="projects-area-title">{area.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── 2. ÖNE ÇIKAN PROJE ─── */}
      <section className="projects-featured-section">
        <div className="projects-featured-container">
          <p className="projects-featured-label">ÖNE ÇIKAN PROJEMİZ</p>

          <div className="projects-featured-grid">
            {/* Sol: Görsel */}
            <div className="projects-featured-image-wrapper">
              <ResponsiveImage
                image={featuredProject.image}
                sizes={FEATURED_SIZES}
                alt={featuredProject.name}
                className="projects-featured-image"
                loading="lazy"
              />
            </div>

            {/* Sağ: Bilgiler */}
            <div className="projects-featured-info">
              <h2 className="projects-featured-name">{featuredProject.name}</h2>

              <span className="projects-featured-location">
                {featuredProject.location}
              </span>

              <p className="projects-featured-desc">
                {featuredProject.description}
              </p>

              <div className="projects-featured-meta">
                <div className="projects-featured-meta-item">
                  <span className="projects-featured-meta-label">TOPLAM TONAJ</span>
                  <span className="projects-featured-meta-value">
                    {featuredProject.tonnage} TON
                  </span>
                </div>
                {featuredProject.showYear && (
                  <div className="projects-featured-meta-item">
                    <span className="projects-featured-meta-label">YAPIM YILI</span>
                    <span className="projects-featured-meta-value">
                      {featuredProject.year}
                    </span>
                  </div>
                )}
              </div>

              <Link to={featuredProject.detailPath} className="projects-featured-btn">
                PROJEYİ İNCELE →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. REFERANS PROJELER ─── */}
      <section className="projects-reference-section">
        <div className="projects-reference-container">
          <h2 className="projects-reference-title">REFERANS PROJELER</h2>

          <div className="projects-grid">
            {/* Sekiz proje kartı */}
            {referenceProjects.map((project) => (
              <article key={project.id} className="projects-card">
                <div className="projects-card-image-wrapper">
                  <ResponsiveImage
                    image={project.image}
                    sizes={cardSizes(project.image)}
                    alt={project.name}
                    className="projects-card-image"
                    loading="lazy"
                  />
                </div>

                <div className="projects-card-body">
                  <div className="projects-card-meta-row">
                    <span className="projects-card-location">
                      {project.location}
                    </span>
                  </div>

                  <h3 className="projects-card-name">{project.name}</h3>

                  {project.tonnage > 0 && (
                    <span className="projects-card-tonnage">
                      {project.tonnage} TON
                    </span>
                  )}
                  {project.tonnage === 0 && (
                    <span className="projects-card-tonnage">0 TON</span>
                  )}

                  <div className="projects-card-spacer" />

                  <Link to={project.detailPath} className="projects-card-link">
                    DETAYLARI İNCELE →
                  </Link>
                </div>
              </article>
            ))}

            {/* Galeri kartı — 9. kutu */}
            <div className="projects-gallery-card">
              <div className="projects-gallery-image-wrapper">
                <ResponsiveImage
                  image={galleryData.image}
                  sizes={GALLERY_CARD_SIZES}
                  alt="ÖZG ÇELİK YAPI proje fotoğrafları galerisi"
                  className="projects-gallery-image"
                  loading="lazy"
                />
                <div className="projects-gallery-overlay">
                  <h3 className="projects-gallery-title">{galleryData.title}</h3>
                  <p className="projects-gallery-subtitle">
                    {galleryData.subtitle}
                  </p>
                  <Link to={galleryData.galleryPath} className="projects-gallery-link">
                    GALERİYİ İNCELE →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
