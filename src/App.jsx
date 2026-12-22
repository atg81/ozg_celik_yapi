import { useState, useRef, useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import QuoteModal from './components/QuoteModal'
import Home from './pages/Home'
import Principles from './pages/Principles'
import Projects from './pages/Projects'
import Activities from './pages/Activities'
import References from './pages/References'
import Contact from './pages/Contact'
import Kvkk from './pages/Kvkk'

// Fotoğraf ağırlıklı sayfalar ayrı paket olarak, yalnızca açıldıklarında yüklenir
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Gallery = lazy(() => import('./pages/Gallery'))

// Ayrı paket yüklenirken ilk ekran boş beyaz kalmasın
const pageFallback = (
  <div
    aria-hidden="true"
    style={{ minHeight: 'var(--first-screen-height)', backgroundColor: 'var(--color-primary)' }}
  />
)

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const teklifBtnRef = useRef(null)
  const { pathname } = useLocation()

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  // Sayfa değiştiğinde yeni sayfa en üstten açılır
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="app-container">
      <Navbar
        onTeklifClick={openModal}
        teklifBtnRef={teklifBtnRef}
      />
      <Suspense fallback={pageFallback}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ilkelerimiz-ve-degerlerimiz" element={<Principles />} />
          <Route path="/projelerimiz" element={<Projects />} />
          <Route path="/projelerimiz/:slug" element={<ProjectDetail />} />
          <Route path="/galerimiz" element={<Gallery />} />
          <Route path="/faaliyet-alanlari" element={<Activities />} />
          <Route path="/referanslarimiz" element={<References />} />
          <Route path="/iletisim" element={<Contact />} />
          <Route path="/kvkk" element={<Kvkk />} />
          {/* Bilinmeyen adresler ana sayfaya yönlendirilir */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Footer />
      <QuoteModal
        isOpen={isModalOpen}
        onClose={closeModal}
        triggerRef={teklifBtnRef}
      />
    </div>
  )
}

export default App
