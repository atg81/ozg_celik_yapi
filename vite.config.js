import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { handleQuoteRequest } from './server/teklif.js'

const MAX_BODY_BYTES = 20 * 1024

/**
 * Teklif formu API'si — yalnızca `npm run dev` sırasında çalışır (build'e girmez).
 * /api/teklif isteklerini server/teklif.js karşılar; ortam değişkenleri sunucuda kalır.
 */
function quoteApi(env) {
  return {
    name: 'ozg-teklif-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/teklif', async (req, res) => {
        const send = (status, json) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store')
          res.end(JSON.stringify(json))
        }

        // İstek gövdesi en fazla 20 KB
        const chunks = []
        let size = 0
        for await (const chunk of req) {
          size += chunk.length
          if (size > MAX_BODY_BYTES) return send(413, { ok: false })
          chunks.push(chunk)
        }

        try {
          const { status, json } = await handleQuoteRequest({
            method: req.method,
            headers: req.headers,
            rawBody: Buffer.concat(chunks).toString('utf8'),
            ip: req.socket.remoteAddress,
            env,
          })
          send(status, json)
        } catch (error) {
          console.error('[teklif] Beklenmeyen hata:', error)
          send(500, { ok: false })
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // .env.local dahil bütün değişkenler yalnızca bu sunucu tarafı eklentiye verilir. Tarayıcıya
  // giden koda Vite yalnızca VITE_ önekli değişkenleri koyar; buradakilerin hiçbiri bu önekte değil.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), quoteApi(env)],
    // Prerender (scripts/prerender.mjs), ayrı yüklenen sayfaların CSS dosyalarını bu listeden bulur;
    // liste build sonunda silinir, yayına gitmez
    build: { manifest: true },
  }
})
