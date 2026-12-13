import { useState, useRef, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router'
import Navbar from './components/Navbar'
import QuoteModal from './components/QuoteModal'
import Home from './pages/Home'
import Principles from './pages/Principles'
import Projects from './pages/Projects'
import Activities from './pages/Activities'
import References from './pages/References'
import Contact from './pages/Contact'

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
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ilkelerimiz-ve-degerlerimiz" element={<Principles />} />
        <Route path="/projelerimiz" element={<Projects />} />
        <Route path="/faaliyet-alanlari" element={<Activities />} />
        <Route path="/referanslarimiz" element={<References />} />
        <Route path="/iletisim" element={<Contact />} />
        {/* Bilinmeyen adresler ana sayfaya yönlendirilir */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <QuoteModal
        isOpen={isModalOpen}
        onClose={closeModal}
        triggerRef={teklifBtnRef}
      />
    </div>
  )
}

export default App
