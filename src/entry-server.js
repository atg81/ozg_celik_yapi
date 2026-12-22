/**
 * Build sırasında sayfaları hazır HTML'e çeviren giriş (scripts/prerender.mjs kullanır).
 * Tarayıcıya gitmez. Ayrı paket olarak yüklenen sayfalar (Galeri, Proje detayı) de
 * beklenir; HTML'de sayfanın tam içeriği bulunur.
 */
import { StrictMode, createElement } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import App from './App.jsx'

export { getSeo, headTags, INDEXABLE_PATHS, NOT_FOUND_PATH, SITE_URL } from './seo/seo.js'

/** @param {string} url sayfa adresi, ör. '/projelerimiz' */
export async function render(url) {
  // <StrictMode><StaticRouter location={url}><App /></StaticRouter></StrictMode>
  const tree = createElement(
    StrictMode,
    null,
    createElement(StaticRouter, { location: url }, createElement(App))
  )
  const { prelude } = await prerenderToNodeStream(tree)

  let html = ''
  for await (const chunk of prelude) html += chunk
  return html
}
