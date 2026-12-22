import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { MAX_LENGTH, PROJECT_TYPES, validateQuote } from '../utils/quoteForm'
import './QuoteRequestForm.css'

// Gönderim adresi: şimdilik yalnızca `npm run dev` sırasında vite.config.js karşılar
const API_URL = '/api/teklif'
const TIMEOUT_MS = 15000
const CONTACT_EMAIL = 'ozgcelikozgurunal@hotmail.com'

/** Gönderim anahtarı (UUID v4): aynı talep tekrar denenirse e-posta ikinci kez gönderilmez */
const newKey = () =>
  crypto.randomUUID?.() ??
  // randomUUID yalnızca güvenli bağlantıda (https, localhost) var; yerel ağ adresi için yedek
  '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) =>
    (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
  )

const INITIAL_FORM = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  projectType: '',
  tonnage: '',
  notes: '',
}

/**
 * QuoteRequestForm — Paylaşılan teklif talep formu
 *
 * Props:
 *  - idPrefix   : string  — Sayfa içinde birden fazla form varken ID çakışmasını önler
 *                           Örn: "contact" | "modal"
 *  - variant    : string  — "page" (geniş, iki sütun) | "modal" (tek sütun, kompakt)
 *  - onSuccess  : fn?     — Başarılı gönderimde çağrılacak isteğe bağlı callback
 *
 * KVKK bağlantısı yeni sekmede açılır: form ve içindeki bilgiler bu sekmede olduğu gibi kalır.
 *
 * Gönderim: bilgiler sunucu tarafına (server/teklif.js) gider, e-postayı orası gönderir.
 * Başarılı yanıt, e-postanın gönderilmek üzere kabul edildiği anlamına gelir; teslim edildiği
 * anlamına gelmez. Aynı talep için tek gönderim anahtarı kullanılır (çift gönderime karşı).
 */
export default function QuoteRequestForm({ idPrefix = 'qrf', variant = 'page', onSuccess }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('') // '' | 'generic' | 'rate'

  const sendingRef = useRef(false) // hızlı çift tıklamada ikinci isteği engeller
  const keyRef = useRef(null) // bu talebin gönderim anahtarı
  const startedAtRef = useRef(0) // spam kontrolü: formun açıldığı an
  const trapRef = useRef(null) // spam kontrolü: bot tuzağı alanı

  useEffect(() => {
    startedAtRef.current = Date.now()
  }, [])

  const id = (field) => `${idPrefix}-${field}`

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    // Bilgi değişti: bu artık yeni bir talep
    keyRef.current = null
    setSendError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sendingRef.current) return

    const validationErrors = validateQuote(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    // Aynı bilgilerle tekrar denenirse aynı anahtar kullanılır
    keyRef.current ??= newKey()
    sendingRef.current = true
    setSending(true)
    setSendError('')

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          idempotencyKey: keyRef.current,
          source: idPrefix,
          page: window.location.pathname,
          elapsedMs: Date.now() - startedAtRef.current,
          trap: trapRef.current?.value ?? '',
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      const result = await response.json().catch(() => ({}))

      if (response.ok && result.ok) {
        keyRef.current = null
        setSubmitted(true)
        setForm(INITIAL_FORM)
        setErrors({})
        if (onSuccess) onSuccess()
      } else if (response.status === 400 && result.errors) {
        setErrors(result.errors)
      } else {
        setSendError(response.status === 429 ? 'rate' : 'generic')
      }
    } catch {
      // Bağlantı yok veya süre doldu: bilgiler formda kalır, aynı anahtarla tekrar denenebilir
      setSendError('generic')
    } finally {
      sendingRef.current = false
      setSending(false)
    }
  }

  const handleReset = () => {
    setSubmitted(false)
    setForm(INITIAL_FORM)
    setErrors({})
    setSendError('')
    keyRef.current = null
    startedAtRef.current = Date.now()
  }

  const isModal = variant === 'modal'
  const gridClass = isModal ? 'qrf-grid qrf-grid--single' : 'qrf-grid qrf-grid--two-col'

  if (submitted) {
    return (
      <div className="qrf-success" role="alert" aria-live="polite">
        <div className="qrf-success-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h3 className="qrf-success-title">Talebiniz Alındı</h3>
        <p className="qrf-success-desc">
          En kısa sürede sizinle iletişime geçeceğiz.
        </p>
        <button type="button" className="qrf-success-btn" onClick={handleReset}>
          Yeni Talep Oluştur
        </button>
      </div>
    )
  }

  return (
    <form
      className="qrf-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Proje Teklif Talep Formu"
    >
      <div className={gridClass}>

        {/* AD SOYAD */}
        <div className="qrf-field qrf-field--full">
          <label htmlFor={id('fullName')} className="qrf-label">
            AD SOYAD / YETKİLİ KİŞİ
            <span className="qrf-required" aria-label="zorunlu">*</span>
          </label>
          <input
            id={id('fullName')}
            name="fullName"
            maxLength={MAX_LENGTH.fullName}
            type="text"
            className={`qrf-input${errors.fullName ? ' qrf-input--error' : ''}`}
            placeholder="Örn: Ahmet Yılmaz"
            value={form.fullName}
            onChange={handleChange}
            autoComplete="name"
            aria-required="true"
            aria-describedby={errors.fullName ? id('fullName-err') : undefined}
          />
          {errors.fullName && (
            <span id={id('fullName-err')} className="qrf-error" role="alert">
              {errors.fullName}
            </span>
          )}
        </div>

        {/* KURUM / ŞİRKET */}
        <div className="qrf-field qrf-field--full">
          <label htmlFor={id('company')} className="qrf-label">
            KURUM / ŞİRKET ADI
            <span className="qrf-required" aria-label="zorunlu">*</span>
          </label>
          <input
            id={id('company')}
            name="company"
            maxLength={MAX_LENGTH.company}
            type="text"
            className={`qrf-input${errors.company ? ' qrf-input--error' : ''}`}
            placeholder="Örn: Anadolu Enerji & Sanayi A.Ş."
            value={form.company}
            onChange={handleChange}
            autoComplete="organization"
            aria-required="true"
            aria-describedby={errors.company ? id('company-err') : undefined}
          />
          {errors.company && (
            <span id={id('company-err')} className="qrf-error" role="alert">
              {errors.company}
            </span>
          )}
        </div>

        {/* E-POSTA */}
        <div className={`qrf-field${isModal ? ' qrf-field--full' : ' qrf-field--half'}`}>
          <label htmlFor={id('email')} className="qrf-label">
            E-POSTA ADRESİ
            <span className="qrf-required" aria-label="zorunlu">*</span>
          </label>
          <input
            id={id('email')}
            name="email"
            maxLength={MAX_LENGTH.email}
            type="email"
            className={`qrf-input${errors.email ? ' qrf-input--error' : ''}`}
            placeholder="adiniz@sirketiniz.com"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            aria-required="true"
            aria-describedby={errors.email ? id('email-err') : undefined}
          />
          {errors.email && (
            <span id={id('email-err')} className="qrf-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        {/* TELEFON */}
        <div className={`qrf-field${isModal ? ' qrf-field--full' : ' qrf-field--half'}`}>
          <label htmlFor={id('phone')} className="qrf-label">
            TELEFON NUMARASI
            <span className="qrf-required" aria-label="zorunlu">*</span>
          </label>
          <input
            id={id('phone')}
            name="phone"
            maxLength={MAX_LENGTH.phone}
            type="tel"
            className={`qrf-input${errors.phone ? ' qrf-input--error' : ''}`}
            placeholder="+90 (5XX) XXX XX XX"
            value={form.phone}
            onChange={handleChange}
            autoComplete="tel"
            aria-required="true"
            aria-describedby={errors.phone ? id('phone-err') : undefined}
          />
          {errors.phone && (
            <span id={id('phone-err')} className="qrf-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        {/* PROJE TÜRÜ */}
        <div className="qrf-field qrf-field--full">
          <label htmlFor={id('projectType')} className="qrf-label">
            PROJE TÜRÜ
            <span className="qrf-required" aria-label="zorunlu">*</span>
          </label>
          <div className="qrf-select-wrapper">
            <select
              id={id('projectType')}
              name="projectType"
              className={`qrf-select${errors.projectType ? ' qrf-input--error' : ''}`}
              value={form.projectType}
              onChange={handleChange}
              aria-required="true"
              aria-describedby={errors.projectType ? id('projectType-err') : undefined}
            >
              <option value="" disabled>Proje türünü seçiniz…</option>
              {PROJECT_TYPES.map((type) => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
            <span className="qrf-select-arrow" aria-hidden="true">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </div>
          {errors.projectType && (
            <span id={id('projectType-err')} className="qrf-error" role="alert">
              {errors.projectType}
            </span>
          )}
        </div>

        {/* TAHMİNİ TONAJ */}
        <div className="qrf-field qrf-field--full">
          <label htmlFor={id('tonnage')} className="qrf-label">
            TAHMİNİ ÇELİK TONAJI / ALANI (m²)
          </label>
          <input
            id={id('tonnage')}
            name="tonnage"
            maxLength={MAX_LENGTH.tonnage}
            type="text"
            className="qrf-input"
            placeholder="Örn: 450 Ton veya 8.500 m²"
            value={form.tonnage}
            onChange={handleChange}
          />
        </div>

        {/* PROJE NOTLARI */}
        <div className="qrf-field qrf-field--full">
          <label htmlFor={id('notes')} className="qrf-label">
            PROJE NOTLARI / TEKNİK ŞARTNAME ÖZETİ
            <span className="qrf-required" aria-label="zorunlu">*</span>
          </label>
          <textarea
            id={id('notes')}
            name="notes"
            maxLength={MAX_LENGTH.notes}
            className={`qrf-textarea${errors.notes ? ' qrf-input--error' : ''}`}
            placeholder="Projenizin lokasyonu, temel teknik özellikleri, kapasite ve ihtiyaç duyduğunuz çözümler hakkında bilgi verebilirsiniz."
            value={form.notes}
            onChange={handleChange}
            rows={isModal ? 3 : 5}
            aria-required="true"
            aria-describedby={errors.notes ? id('notes-err') : undefined}
          />
          {errors.notes && (
            <span id={id('notes-err')} className="qrf-error" role="alert">
              {errors.notes}
            </span>
          )}
        </div>

      </div>

      {/* KVKK — yalnızca bilgilendirme (onay kutusu değildir) */}
      <div className="qrf-kvkk-row">
        <p className="qrf-kvkk-text">
          Kişisel verilerinizin işlenmesine ilişkin ayrıntılı bilgi için{' '}
          <Link
            to="/kvkk"
            target="_blank"
            rel="noopener noreferrer"
            className="qrf-kvkk-link"
            aria-label="KVKK Aydınlatma Metni (yeni sekmede açılır)"
          >
            KVKK Aydınlatma Metni
          </Link>
          'ni inceleyebilirsiniz.
        </p>
      </div>

      {/* Bot tuzağı: ziyaretçiye ve ekran okuyucuya görünmez; dolduran gönderim e-posta olmaz */}
      <div className="qrf-trap" aria-hidden="true">
        <label htmlFor={id('trap')}>Bu alanı boş bırakın</label>
        <input id={id('trap')} ref={trapRef} type="text" name="referans_kodu" tabIndex={-1} autoComplete="off" />
      </div>

      {/* GÖNDERİM HATASI */}
      {sendError && (
        <p className="qrf-send-error" role="alert">
          {sendError === 'rate' ? (
            'Kısa sürede çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.'
          ) : (
            <>
              Talebiniz şu anda gönderilemedi. Bilgileriniz formda duruyor; lütfen biraz sonra
              tekrar deneyin ya da bize <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{' '}
              adresinden ulaşın.
            </>
          )}
        </p>
      )}

      {/* SUBMIT */}
      <button
        type="submit"
        id={id('submit-btn')}
        className="qrf-submit-btn"
        disabled={sending}
        aria-busy={sending}
      >
        <span className="qrf-submit-icon" aria-hidden="true">
          {sending ? (
            <span className="qrf-spinner" />
          ) : (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          )}
        </span>
        {sending ? 'GÖNDERİLİYOR…' : 'MESAJ VE TEKLİF TALEBİNİ İLET'}
      </button>
    </form>
  )
}
