/**
 * Teklif formu e-posta gönderimi — sunucu tarafı
 *
 * Tarayıcıdan gelen form verisini doğrular, temel spam kontrollerini yapar ve Resend
 * üzerinden e-posta gönderir. API anahtarı ve alıcı adresi yalnızca burada, ortam
 * değişkenlerinden okunur; tarayıcıya giden koda hiçbir zaman girmez.
 *
 * Şimdilik yalnızca yerel geliştirmede çalışır: vite.config.js `npm run dev` sırasında
 * /api/teklif isteklerini bu fonksiyona yönlendirir.
 *
 * Ortam değişkenleri (.env.local):
 *  - RESEND_API_KEY   : Resend API anahtarı (gizli)
 *  - QUOTE_TO_EMAIL   : teklif e-postalarının gideceği adres
 *  - QUOTE_FROM_EMAIL : gönderen; boşsa Resend'in test adresi kullanılır
 */
import { PROJECT_TYPES, validateQuote } from '../src/utils/quoteForm.js'

const RESEND_URL = 'https://api.resend.com/emails'
const DEFAULT_FROM = 'ÖZG ÇELİK YAPI Web Sitesi <onboarding@resend.dev>'
const RESEND_TIMEOUT_MS = 10_000

// Bir insanın formu doldurması bundan kısa sürmez; daha hızlı gelen gönderim bot kabul edilir
const MIN_FILL_MS = 3000
// Aynı adresten 10 dakikada en fazla 5 gönderim denemesi
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 }

const SOURCES = { modal: 'Teklif Al penceresi', contact: 'İletişim sayfası' }
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

const attempts = new Map() // IP → deneme zamanları (bellekte; sunucu yeniden başlayınca sıfırlanır)

const reply = (status, json) => ({ status, json })
const fail = (status) => reply(status, { ok: false })
const log = (...args) => console.info('[teklif]', ...args)

/** Tek satırlık alan: satır sonları ve fazla boşluklar tek boşluğa iner (başlık enjeksiyonuna karşı) */
const line = (value) => String(value ?? '').replace(/\s+/g, ' ').trim()

/** Çok satırlı alan: satır sonları korunur, baştaki/sondaki boşluk atılır */
const multiline = (value) => String(value ?? '').replace(/\r\n?/g, '\n').trim()

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch])

function isRateLimited(ip) {
  const now = Date.now()
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs)
  recent.push(now)
  attempts.set(ip, recent)
  return recent.length > RATE_LIMIT.max
}

/**
 * Bir teklif isteğini işler.
 * @param {{method: string, headers: Record<string, string>, rawBody: string, ip?: string, env: Record<string, string>}} request
 * @returns {Promise<{status: number, json: object}>}
 */
export async function handleQuoteRequest({ method, headers, rawBody, ip = 'bilinmiyor', env }) {
  if (method !== 'POST') return fail(405)
  if (!String(headers['content-type'] ?? '').startsWith('application/json')) return fail(415)

  // Yalnızca sitenin kendi sayfalarından gelen istekler (başka sitelerden gönderilemez)
  let originHost = ''
  try {
    originHost = new URL(headers.origin).host
  } catch {
    // Origin başlığı yok veya geçersiz
  }
  if (!originHost || originHost !== headers.host) return fail(403)

  let body
  try {
    body = JSON.parse(rawBody)
  } catch {
    return fail(400)
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return fail(400)

  // Spam: bot tuzağı alanı doldurulmuşsa veya form çok hızlı gönderildiyse e-posta gönderilmez.
  // Bot ayırt edemesin diye başarılı yanıt döner.
  if (line(body.trap) || !(Number(body.elapsedMs) >= MIN_FILL_MS)) {
    log('Spam kontrolüne takıldı, e-posta gönderilmedi')
    return reply(200, { ok: true })
  }

  const form = {
    fullName: line(body.fullName),
    company: line(body.company),
    email: line(body.email),
    phone: line(body.phone),
    projectType: line(body.projectType),
    tonnage: line(body.tonnage),
    notes: multiline(body.notes),
  }
  const errors = validateQuote(form)
  if (Object.keys(errors).length > 0) return reply(400, { ok: false, errors })

  const idempotencyKey = line(body.idempotencyKey)
  if (!UUID_RE.test(idempotencyKey)) return fail(400)

  if (isRateLimited(ip)) {
    log('Çok sık deneme, e-posta gönderilmedi')
    return fail(429)
  }

  const apiKey = env.RESEND_API_KEY?.trim()
  const to = env.QUOTE_TO_EMAIL?.trim()
  if (!apiKey || !to) {
    console.error('[teklif] RESEND_API_KEY veya QUOTE_TO_EMAIL .env.local dosyasında tanımlı değil')
    return fail(500)
  }

  const email = buildEmail(form, {
    source: SOURCES[body.source] ?? 'Bilinmiyor',
    page: line(body.page).slice(0, 200),
  })

  let response
  try {
    response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        // Aynı anahtarla gelen ikinci istek 24 saat boyunca yeniden gönderilmez
        'Idempotency-Key': `teklif/${idempotencyKey}`,
      },
      body: JSON.stringify({
        from: env.QUOTE_FROM_EMAIL?.trim() || DEFAULT_FROM,
        to: [to],
        reply_to: form.email,
        ...email,
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    })
  } catch (error) {
    console.error('[teklif] Resend\'e ulaşılamadı:', error.name, error.message)
    return fail(502)
  }

  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    console.error(`[teklif] Resend isteği reddetti (HTTP ${response.status}):`, result.name ?? '', result.message ?? '')
    return fail(502)
  }

  // Resend e-postayı gönderilmek üzere kabul etti; bu teslim edildiği anlamına gelmez
  log(`Resend kabul etti, e-posta kimliği: ${result.id}`)
  return reply(200, { ok: true })
}

/** E-posta konusu, HTML ve düz metin içeriği */
function buildEmail(form, { source, page }) {
  const projectType = PROJECT_TYPES.find((type) => type.value === form.projectType).label
  const sentAt = new Intl.DateTimeFormat('tr-TR', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Europe/Istanbul',
  }).format(new Date())
  const telHref = `tel:${form.phone.replace(/[^\d+]/g, '')}`

  const rows = [
    ['Ad Soyad / Yetkili', escapeHtml(form.fullName)],
    ['Kurum / Şirket', escapeHtml(form.company)],
    ['E-posta', `<a href="mailto:${escapeHtml(form.email)}" style="color:#315A73;">${escapeHtml(form.email)}</a>`],
    ['Telefon', `<a href="${escapeHtml(telHref)}" style="color:#315A73;">${escapeHtml(form.phone)}</a>`],
    ['Proje Türü', escapeHtml(projectType)],
    ['Tahmini Tonaj / Alan', form.tonnage ? escapeHtml(form.tonnage) : '<span style="color:#8a96a3;">Belirtilmedi</span>'],
  ]

  const cell = 'padding:12px 16px;border-bottom:1px solid #EEF1F2;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;vertical-align:top;'
  const html = `<!DOCTYPE html>
<html lang="tr">
<body style="margin:0;padding:24px;background-color:#EEF1F2;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background-color:#FFFFFF;border-collapse:collapse;">
    <tr>
      <td style="padding:22px 24px;background-color:#12212F;border-bottom:3px solid #8BAE32;">
        <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:1px;color:#8BAE32;font-weight:bold;">ÖZG ÇELİK YAPI · WEB SİTESİ</div>
        <div style="font-family:Arial,Helvetica,sans-serif;font-size:20px;color:#FFFFFF;font-weight:bold;margin-top:6px;">Yeni Teklif Talebi</div>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 8px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${rows
            .map(
              ([label, value]) => `<tr>
            <td style="${cell}width:38%;color:#315A73;font-weight:bold;">${label}</td>
            <td style="${cell}color:#12212F;">${value}</td>
          </tr>`
            )
            .join('\n          ')}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 24px 8px;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#315A73;font-weight:bold;">Proje Notları / Teknik Şartname Özeti</td>
    </tr>
    <tr>
      <td style="padding:0 24px 20px;">
        <div style="padding:14px 16px;background-color:#EEF1F2;border-left:3px solid #315A73;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#12212F;">${escapeHtml(form.notes).replace(/\n/g, '<br>')}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:14px 24px;border-top:1px solid #EEF1F2;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#6b7785;">
        Gönderim: ${escapeHtml(sentAt)} · Form: ${escapeHtml(source)}${page ? ` (${escapeHtml(page)})` : ''}<br>
        Bu e-postayı yanıtladığınızda yanıtınız doğrudan talep sahibine (${escapeHtml(form.email)}) gider.
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = [
    'YENİ TEKLİF TALEBİ — ÖZG ÇELİK YAPI WEB SİTESİ',
    '',
    `Ad Soyad / Yetkili   : ${form.fullName}`,
    `Kurum / Şirket       : ${form.company}`,
    `E-posta              : ${form.email}`,
    `Telefon              : ${form.phone}`,
    `Proje Türü           : ${projectType}`,
    `Tahmini Tonaj / Alan : ${form.tonnage || 'Belirtilmedi'}`,
    '',
    'Proje Notları / Teknik Şartname Özeti:',
    form.notes,
    '',
    '—',
    `Gönderim: ${sentAt} · Form: ${source}${page ? ` (${page})` : ''}`,
    `Bu e-postayı yanıtladığınızda yanıtınız doğrudan talep sahibine (${form.email}) gider.`,
  ].join('\n')

  return {
    subject: `Yeni teklif talebi: ${projectType} – ${form.fullName}`.slice(0, 200),
    html,
    text,
  }
}

