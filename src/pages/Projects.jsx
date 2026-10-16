import './Projects.css'
import { featuredProject, referenceProjects, galleryData } from '../data/projects'

export default function Projects() {
  return (
    <main className="projects-page">
      {/* ─── 1. ÜST BAŞLIK BÖLÜMÜ ─── */}
      <section className="projects-header-section">
        <div className="projects-header-container">
          <h1 className="projects-page-title">PROJELERİMİZ</h1>
          <p className="projects-page-description">
            Yapısal çelik sektöründeki deneyimimiz ve uzman kadromuzla, endüstriyel
            tesislerden spor yapılarına kadar farklı ölçeklerde projeler
            gerçekleştiriyoruz. Her projemizde mühendislik disiplinini, güvenilirliği
            ve kaliteli üretim anlayışını ön planda tutuyoruz.
          </p>
        </div>
      </section>

      {/* ─── 2. ÖNE ÇIKAN PROJE ─── */}
      <section className="projects-featured-section">
        <div className="projects-featured-container">
          <p className="projects-featured-label">ÖNE ÇIKAN PROJEMİZ</p>

          <div className="projects-featured-grid">
            {/* Sol: Görsel */}
            <div className="projects-featured-image-wrapper">
              <img
                src={featuredProject.image}
                alt={featuredProject.name}
                className="projects-featured-image"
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
                <div className="projects-featured-meta-item">
                  <span className="projects-featured-meta-label">YAPIM YILI</span>
                  <span className="projects-featured-meta-value">
                    {featuredProject.year}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="projects-featured-btn"
                disabled={!featuredProject.detailPath}
                aria-disabled={!featuredProject.detailPath}
                onClick={() => {
                  if (featuredProject.detailPath) {
                    // İleride detay sayfasına yönlendirme buradan yapılacak
                  }
                }}
              >
                PROJEYİ İNCELE →
              </button>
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
                  <img
                    src={project.image}
                    alt={project.name}
                    className="projects-card-image"
                  />
                </div>

                <div className="projects-card-body">
                  <div className="projects-card-meta-row">
                    <span className="projects-card-location">
                      {project.location}
                    </span>
                    <span className="projects-card-year">{project.year}</span>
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

                  <button
                    type="button"
                    className="projects-card-link"
                    aria-disabled={!project.detailPath}
                    onClick={() => {
                      if (project.detailPath) {
                        // İleride detay sayfasına yönlendirme buradan yapılacak
                      }
                    }}
                  >
                    DETAYLARI İNCELE →
                  </button>
                </div>
              </article>
            ))}

            {/* Galeri kartı — 9. kutu */}
            <div className="projects-gallery-card">
              <div className="projects-gallery-image-wrapper">
                <img
                  src={galleryData.image}
                  alt={galleryData.title}
                  className="projects-gallery-image"
                />
                <div className="projects-gallery-overlay">
                  <h3 className="projects-gallery-title">{galleryData.title}</h3>
                  <p className="projects-gallery-subtitle">
                    {galleryData.subtitle}
                  </p>
                  <button
                    type="button"
                    className="projects-gallery-link"
                    aria-disabled={!galleryData.galleryPath}
                    onClick={() => {
                      if (galleryData.galleryPath) {
                        // İleride galeri sayfasına yönlendirme buradan yapılacak
                      }
                    }}
                  >
                    GALERİYİ İNCELE →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
