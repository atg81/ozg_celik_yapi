import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Principles from './pages/Principles'

function App() {
  const [activePage, setActivePage] = useState('values')

  return (
    <div className="app-container">
      <Navbar activeItem={activePage} onNavigate={setActivePage} />
      {activePage === 'values' ? <Principles /> : <Home />}
    </div>
  )
}

export default App
