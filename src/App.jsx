import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Principles from './pages/Principles'
import Projects from './pages/Projects'
import Activities from './pages/Activities'
import References from './pages/References'

function App() {
  const [activePage, setActivePage] = useState('values')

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
      default:
        return <Home />
    }
  }

  return (
    <div className="app-container">
      <Navbar activeItem={activePage} onNavigate={setActivePage} />
      {renderPage()}
    </div>
  )
}

export default App
