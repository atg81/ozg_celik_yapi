import { useEffect, useRef } from 'react'
import QuoteRequestForm from './QuoteRequestForm'
import './QuoteModal.css'

/**
 * QuoteModal — Teklif Al modal penceresi
 *
 * Props:
 *  - isOpen    : boolean  — Modal görünür mü?
 *  - onClose   : fn       — Kapatma callback'i
 *  - triggerRef: ref?     — Odağın geri döneceği trigger elementi
 */
export default function QuoteModal({ isOpen, onClose, triggerRef }) {
  const modalRef = useRef(null)
  const firstFocusRef = useRef(null)

  // ── Açılma / kapanma yan etkileri ──
  useEffect(() => {
    if (!isOpen) return

    // Arka plan kaydırmasını kilitle
    const scrollY = window.scrollY
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.width = '100%'
    document.body.style.overflowY = 'scroll'

    // İlk odaklanabilir alana odaklan
    const timer = setTimeout(() => {
      firstFocusRef.current?.focus()
    }, 50)

    return () => {
      // Kaydırma kilidini geri al
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.overflowY = ''
      window.scrollTo(0, scrollY)

      clearTimeout(timer)

      // Odağı trigger butonuna geri döndür
      if (triggerRef?.current) {
        triggerRef.current.focus()
      }
    }
  }, [isOpen, triggerRef])

  // ── Escape tuşu dinleyicisi ──
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // ── Tab tuzağı — odağı modal içinde tut ──
  useEffect(() => {
    if (!isOpen || !modalRef.current) return

    const FOCUSABLE = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(', ')

    const handleTabTrap = (e) => {
      if (e.key !== 'Tab') return
      const focusable = Array.from(modalRef.current.querySelectorAll(FOCUSABLE))
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleTabTrap)
    return () => document.removeEventListener('keydown', handleTabTrap)
  }, [isOpen])

  if (!isOpen) return null

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      className="quote-modal-overlay"
      onClick={handleOverlayClick}
      aria-hidden="false"
    >
      <div
        ref={modalRef}
        className="quote-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
      >
        {/* ─── MODAL BAŞLIK ─── */}
        <div className="quote-modal-header">
          <div className="quote-modal-header-content">
            <p className="quote-modal-eyebrow">RFP FORM 2026</p>
            <h2 id="quote-modal-title" className="quote-modal-title">
              Proje Bilgi ve Teklif Talep Formu
            </h2>
            <p className="quote-modal-desc">
              Projenizin detaylarını bizimle paylaşın. Ekibimiz talebinizi değerlendirsin.
            </p>
          </div>

          {/* Kapatma Butonu */}
          <button
            type="button"
            className="quote-modal-close-btn"
            onClick={onClose}
            aria-label="Modalı kapat"
            ref={firstFocusRef}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ─── FORM ALANI ─── */}
        <div className="quote-modal-body">
          <QuoteRequestForm
            idPrefix="modal"
            variant="modal"
          />
        </div>
      </div>
    </div>
  )
}
