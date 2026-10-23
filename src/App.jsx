import { useState, useRef } from 'react'
import Navbar from './components/Navbar'
import QuoteModal from './components/QuoteModal'
import Home from './pages/Home'
import Principles from './pages/Principles'
import Projects from './pages/Projects'
import Activities from './pages/Activities'
import References from './pages/References'
import Contact from './pages/Contact'

function App() {
  const [activePage, setActivePage] = useState('values')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const teklifBtnRef = useRef(null)

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  const renderPage = () => {
    switch (activePage) {
      case 'values':
        return <Principles />
      case 'projects':
        return <Projects />
      case 'services':
        return <Activities />
      case 'references':
        return <References />
      case 'contact':
        return <Contact />
      default:
        return <Home />
    }
  }

  return (
    <div className="app-container">
      <Navbar
        activeItem={activePage}
        onNavigate={setActivePage}
        onTeklifClick={openModal}
        teklifBtnRef={teklifBtnRef}
      />
      {renderPage()}
      <QuoteModal
        isOpen={isModalOpen}
        onClose={closeModal}
        triggerRef={teklifBtnRef}
      />
    </div>
  )
}

export default App
