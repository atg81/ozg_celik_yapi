import Navbar from './components/Navbar'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main style={{ padding: '4rem 2rem', textAlign: 'center', minHeight: 'calc(100vh - 84px)' }}>
        <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '2.5rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>
          ÖZG ÇELİK YAPI
        </h1>

      </main>
    </div>
  )
}

export default App
