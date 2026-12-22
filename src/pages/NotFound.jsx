import { Link } from 'react-router'
import './NotFound.css'

/**
 * Sayfa bulunamadı (404) — bilinmeyen adresler ve bilinmeyen proje adresleri.
 * Build sırasında 404.html olarak da üretilir; sunucu bu dosyayı 404 durum koduyla gönderir.
 */
export default function NotFound() {
  return (
    <main className="nf-page">
      <section className="nf-hero" aria-labelledby="nf-title">
        <div className="nf-container">
          <p className="nf-code">404</p>
          <h1 id="nf-title" className="nf-title">SAYFA BULUNAMADI</h1>
          <p className="nf-desc">
            Aradığınız sayfa kaldırılmış, adı değişmiş ya da adres hatalı yazılmış olabilir.
            Aşağıdaki bağlantılardan devam edebilirsiniz.
          </p>

          <nav className="nf-actions" aria-label="Sayfa bulunamadı bağlantıları">
            <Link to="/" className="nf-btn nf-btn--primary">ANA SAYFAYA DÖN</Link>
            <Link to="/projelerimiz" className="nf-btn">PROJELERİMİZ</Link>
            <Link to="/iletisim" className="nf-btn">İLETİŞİM</Link>
          </nav>
        </div>
      </section>
    </main>
  )
}
