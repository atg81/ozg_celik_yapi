import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Build'de her sayfa hazır HTML olarak üretilir (scripts/prerender.mjs) ve data-route ile
// işaretlenir. HTML açılan adrese aitse React onu canlandırır (hydrate). 404.html bilinmeyen
// her adreste gösterilebildiği için '*' ile işaretlidir. `npm run dev` sırasında veya sunucu
// başka bir sayfanın HTML'ini gönderirse sayfa eskisi gibi baştan çizilir.
const route = container.dataset.route
const path = window.location.pathname.replace(/(.)\/+$/, '$1') // "/projelerimiz/" → "/projelerimiz"

if (route && (route === path || route === '*')) {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}
