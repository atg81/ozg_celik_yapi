import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './Lightbox.css'

const FOCUSABLE = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
const SWIPE_THRESHOLD = 50 // px

/**
 * Lightbox — fotoğrafları tam ekranda gösterir
 *
 * Props:
 *  - photos       : getPhotos() çıktısı
 *  - index        : açık fotoğrafın sırası
 *  - title        : alt yazıda gösterilecek başlık (isteğe bağlı)
 *  - onClose      : kapatma callback'i
 *  - onIndexChange: (yeniSıra) => void
 *
 * Klavye: ← / → geçiş, ESC kapatma, Tab odağı pencere içinde tutar.
 * Dokunmatik: sola / sağa kaydırarak geçiş.
 */
export default function Lightbox({ photos, index, title, onClose, onIndexChange }) {
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)
  const touchStart = useRef(null)

  const total = photos.length
  const photo = photos[index]
  const hasMany = total > 1

  const show = (next) => onIndexChange((next + total) % total)
  const showPrev = () => show(index - 1)
  const showNext = () => show(index + 1)

  // ── Açılış: kaydırma kilidi, odak; kapanış: eski hâline döndür ──
  useEffect(() => {
    const previouslyFocused = document.activeElement
    const html = document.documentElement
    const scrollbarWidth = window.innerWidth - html.clientWidth
    const prevOverflow = html.style.overflow
    const prevPadding = document.body.style.paddingRight

    html.style.overflow = 'hidden'
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`
    closeBtnRef.current?.focus()

    return () => {
      html.style.overflow = prevOverflow
      document.body.style.paddingRight = prevPadding
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [])

  // ── Klavye: ESC, oklar, Tab tuzağı ──
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowLeft' && hasMany) {
        e.preventDefault()
        onIndexChange((index - 1 + total) % total)
      } else if (e.key === 'ArrowRight' && hasMany) {
        e.preventDefault()
        onIndexChange((index + 1) % total)
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE))
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [index, total, hasMany, onClose, onIndexChange])

  // ── Komşu fotoğrafları önceden yükle (geçiş beklemesiz olsun) ──
  useEffect(() => {
    if (!hasMany) return
    for (const i of [index - 1, index + 1]) {
      const p = photos[(i + total) % total]
      const img = new Image()
      img.sizes = '100vw'
      img.srcset = p.srcSet
      img.src = p.src
    }
  }, [index, total, hasMany, photos])

  if (!photo) return null

  const handleTouchStart = (e) => {
    const t = e.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }

  const handleTouchEnd = (e) => {
    if (!touchStart.current || !hasMany) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touchStart.current.x
    const dy = t.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) showNext()
      else showPrev()
    }
  }

  // Fotoğrafın dışına (boş alana) tıklanınca kapanır
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return createPortal(
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title} – fotoğraf görüntüleyici` : 'Fotoğraf görüntüleyici'}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Üst çubuk: başlık, sayaç, kapatma */}
      <div className="lightbox-topbar">
        <div className="lightbox-caption">
          {title && <p className="lightbox-title">{title}</p>}
          <p className="lightbox-counter" aria-live="polite">
            {index + 1} / {total}
          </p>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Kapat (ESC)"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Fotoğraf alanı */}
      <div className="lightbox-stage" onClick={handleBackdropClick}>
        <img
          key={photo.src}
          className="lightbox-image"
          src={photo.src}
          srcSet={photo.srcSet}
          sizes="100vw"
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          decoding="async"
        />
      </div>

      {/* Önceki / sonraki */}
      {hasMany && (
        <>
          <button
            type="button"
            className="lightbox-nav lightbox-nav--prev"
            onClick={showPrev}
            aria-label="Önceki fotoğraf"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-nav--next"
            onClick={showNext}
            aria-label="Sonraki fotoğraf"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </>
      )}
    </div>,
    document.body
  )
}
