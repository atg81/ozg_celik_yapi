import { Link } from 'react-router'
import './References.css'
import ResponsiveImage from '../components/ResponsiveImage'
import { getImage } from '../data/images'
import { referenceMatrix, featuredReferences } from '../data/references'
import { allProjects } from '../data/projects'

// Öne çıkan referansların detay sayfaları: aynı id'li proje kaydının adresi (src/data/projects.js)
const DETAIL_PATHS = Object.fromEntries(allProjects.map((p) => [p.id, p.detailPath]))

// Kapak zemini (images/referans/referans.jpeg): Dumlupınar projesindeki IMG_0201 ile aynı dosya,
// hazır WebP kopyaları kullanılır. Ekrana uygun olanı References.css seçer.
const COVER_VARS = Object.fromEntries(
  getImage('projects/dumlupinar-havuz/img-0201').variants.map(({ w, url }) => [
    `--ref-cover-bg-${w}`,
    `url(${url})`,
  ])
)

// Kartın masaüstündeki genişliği (sayfa 1600px ile sınırlı, kenar boşlukları 60px)
const CARD_SIZES = 'min(calc(33.3vw - 58px), 475px)'

export default function References() {
  return (
    <main className="references-page" style={COVER_VARS}>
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
              {/* Telefonda satırlar CSS ile karta dönüşür. Tarayıcılar "display" değişince tablo
                  anlamını düşürdüğü için roller açıkça yazılır: ekran okuyucu tabloyu görmeye devam eder */}
              <table className="references-table" role="table" aria-label="Proje Referans Matrisi">
                <thead role="rowgroup">
                  <tr role="row">
                    <th role="columnheader" scope="col">NO</th>
                    <th role="columnheader" scope="col">PROJE / AÇIKLAMA</th>
                    <th role="columnheader" scope="col">UYGULAMA YERİ</th>
                    <th role="columnheader" scope="col">TONAJ</th>
                  </tr>
                </thead>
                <tbody role="rowgroup">
                  {referenceMatrix.map((row, index) => (
                    <tr key={`ref-row-${index}`} role="row">
                      <td role="cell">{String(index + 1).padStart(2, '0')}</td>
                      <td role="cell">{row.project}</td>
                      <td role="cell" data-label="UYGULAMA YERİ">{row.location}</td>
                      <td role="cell" data-label="TONAJ">{row.amount}</td>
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
                  <ResponsiveImage
                    image={project.image}
                    sizes={CARD_SIZES}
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

                  <Link to={DETAIL_PATHS[project.id]} className="references-card-btn">
                    DETAYLARI İNCELE →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
