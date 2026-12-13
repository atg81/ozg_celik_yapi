import './References.css'
import referansBg from '../assets/images/referans/referans.jpeg'
import { referenceMatrix, featuredReferences } from '../data/references'

export default function References() {
  return (
    <main
      className="references-page"
      style={{ '--ref-cover-bg': `url(${referansBg})` }}
    >
      {/* ─── 1. KAPAK ALANI ─── */}
      <section className="references-cover" aria-labelledby="references-cover-heading">
        <div className="references-cover-container">
          <p className="references-cover-eyebrow">
            MÜHENDİSLİK TAAHHÜTLERİ VE TESCİLLİ KÜNYELER
          </p>
          <h1 id="references-cover-heading" className="references-cover-title">
            REFERANSLARIMIZ
          </h1>
          <p className="references-cover-desc">
            ÖZG ÇELİK YAPI olarak farklı sektörlerde gerçekleştirdiğimiz yapısal çelik
            uygulamalarını mühendislik, kalite ve güvenilirlik anlayışımızla hayata
            geçiriyoruz. Endüstriyel tesislerden spor yapılarına uzanan proje geçmişimiz,
            deneyimimizi ve çözüm odaklı yaklaşımımızı yansıtıyor.
          </p>
        </div>
      </section>

      {/* ─── 2. PROJE REFERANS MATRİSİ ─── */}
      <section className="references-matrix-section" aria-labelledby="references-matrix-heading">
        <div className="references-matrix-container">
          <div className="references-matrix-header">
            <h2 id="references-matrix-heading" className="references-matrix-title">
              PROJE REFERANS MATRİSİ
            </h2>
            <span className="references-matrix-count">
              {referenceMatrix.length} KAYIT
            </span>
          </div>

          <div className="references-table-wrapper">
            <div className="references-table-scroll">
              <table className="references-table" aria-label="Proje Referans Matrisi">
                <thead>
                  <tr>
                    <th scope="col">NO</th>
                    <th scope="col">PROJE / AÇIKLAMA</th>
                    <th scope="col">UYGULAMA YERİ</th>
                    <th scope="col">TONAJ</th>
                  </tr>
                </thead>
                <tbody>
                  {referenceMatrix.map((row, index) => (
                    <tr key={`ref-row-${index}`}>
                      <td>{String(index + 1).padStart(2, '0')}</td>
                      <td>{row.project}</td>
                      <td>{row.location}</td>
                      <td>{row.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. ÖNE ÇIKAN REFERANS UYGULAMALARI ─── */}
      <section className="references-featured-section" aria-labelledby="references-featured-heading">
        <div className="references-featured-container">
          <div className="references-featured-header">
            <h2 id="references-featured-heading" className="references-featured-title">
              ÖNE ÇIKAN REFERANS UYGULAMALARI
            </h2>
          </div>

          <div className="references-featured-grid">
            {featuredReferences.map((project) => (
              <article key={project.id} className="references-card">
                <div className="references-card-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="references-card-image"
                    loading="lazy"
                  />
                </div>

                <div className="references-card-body">
                  <span className="references-card-location">{project.location}</span>
                  <h3 className="references-card-name">{project.name}</h3>

                  <div className="references-card-meta">
                    <div className="references-card-meta-item">
                      <span className="references-card-meta-label">TOPLAM TONAJ</span>
                      <span className="references-card-meta-value references-card-meta-value--accent">
                        {project.tonnage}
                      </span>
                    </div>
                    {project.showYear && (
                      <div className="references-card-meta-item">
                        <span className="references-card-meta-label">YAPIM YILI</span>
                        <span className="references-card-meta-value">{project.year}</span>
                      </div>
                    )}
                  </div>

                  <div className="references-card-spacer" />

                  {/* Görsel öğe — şimdilik işlevsiz */}
                  <span className="references-card-btn" aria-hidden="true">
                    DETAYLARI İNCELE →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
