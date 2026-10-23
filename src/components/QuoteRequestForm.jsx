import { useState } from 'react'
import './QuoteRequestForm.css'

const INITIAL_FORM = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  projectType: '',
  tonnage: '',
  notes: '',
  kvkk: false,
}

/**
 * QuoteRequestForm — Paylaşılan teklif talep formu
 *
 * Props:
 *  - idPrefix   : string  — Sayfa içinde birden fazla form varken ID çakışmasını önler
 *                           Örn: "contact" | "modal"
 *  - variant    : string  — "page" (geniş, iki sütun) | "modal" (tek sütun, kompakt)
 *  - onSuccess  : fn?     — Başarılı gönderimde çağrılacak isteğe bağlı callback
 */
export default function QuoteRequestForm({ idPrefix = 'qrf', variant = 'page', onSuccess }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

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
  }

  const validate = () => {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Bu alan zorunludur.'
    if (!form.company.trim()) errs.company = 'Bu alan zorunludur.'
    if (!form.email.trim()) {
      errs.email = 'Bu alan zorunludur.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Geçerli bir e-posta adresi girin.'
    }
    if (!form.phone.trim()) errs.phone = 'Bu alan zorunludur.'
    if (!form.projectType) errs.projectType = 'Proje türü seçiniz.'
    if (!form.notes.trim()) errs.notes = 'Bu alan zorunludur.'
    if (!form.kvkk) errs.kvkk = 'Devam etmek için onaylayınız.'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    // Demo: gerçek API çağrısı yok
    setSubmitted(true)
    setForm(INITIAL_FORM)
    setErrors({})
    if (onSuccess) onSuccess()
  }

  const handleReset = () => {
    setSubmitted(false)
    setForm(INITIAL_FORM)
    setErrors({})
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
          Bu yalnızca bir demo arayüzüdür. Gerçek bir e-posta gönderimi gerçekleşmemiştir.
          Backend entegrasyonu tamamlandığında mesajınız mühendislik ekibimize iletilecektir.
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
              <option value="fabrika">Çelik Fabrika Binası</option>
              <option value="endustriyel">Endüstriyel Tesis</option>
              <option value="depo">Depo / Antrepo</option>
              <option value="spor">Spor Tesisi</option>
              <option value="hangar">Hangar</option>
              <option value="cati">Çelik Çatı</option>
              <option value="diger">Diğer</option>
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

      {/* KVKK */}
      <div className="qrf-kvkk-row">
        <label className={`qrf-kvkk-label${errors.kvkk ? ' qrf-kvkk-label--error' : ''}`}>
          <input
            id={id('kvkk')}
            name="kvkk"
            type="checkbox"
            className="qrf-checkbox"
            checked={form.kvkk}
            onChange={handleChange}
            aria-required="true"
            aria-describedby={errors.kvkk ? id('kvkk-err') : undefined}
          />
          <span className="qrf-kvkk-text">
            KVKK Aydınlatma Metni kapsamında, talebimin değerlendirilmesi için
            verdiğim bilgilerin işlenmesini kabul ediyorum.
          </span>
        </label>
        {errors.kvkk && (
          <span id={id('kvkk-err')} className="qrf-error qrf-error--kvkk" role="alert">
            {errors.kvkk}
          </span>
        )}
      </div>

      {/* SUBMIT */}
      <button
        type="submit"
        id={id('submit-btn')}
        className="qrf-submit-btn"
      >
        <span className="qrf-submit-icon" aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </span>
        MESAJ VE TEKLİF TALEBİNİ İLET
      </button>
    </form>
  )
}
