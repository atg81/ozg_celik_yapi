import { useState } from 'react'
import Lightbox from './Lightbox'
import './PhotoGrid.css'

// Izgaradaki bir karenin ekrandaki yaklaşık genişliği (tarayıcı uygun boyutu seçer)
const GRID_SIZES =
  '(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) calc(50vw - 40px), min(calc(33.3vw - 50px), 500px)'

/**
 * PhotoGrid — fotoğraf ızgarası + Lightbox
 *
 * Props:
 *  - photos: getPhotos() çıktısı
 *  - title : Lightbox alt yazısı (isteğe bağlı)
 *
 * Masaüstünde 3, tablette 2, mobilde 1 sütun.
 * Kareler sabit 4:3 oranındadır; fotoğraf kırpılır ama esnetilmez.
 * Tıklanan fotoğraf Lightbox'ta tam hâliyle açılır.
 */
export default function PhotoGrid({ photos, title }) {
  const [openIndex, setOpenIndex] = useState(null)

  if (!photos.length) return null

  return (
    <>
      <ul className="photo-grid">
        {photos.map((photo, i) => (
          <li key={photo.src} className="photo-grid-cell">
            <button
              type="button"
              className="photo-grid-item"
              onClick={() => setOpenIndex(i)}
              aria-label={`${photo.alt} – büyüt`}
            >
              <img
                className="photo-grid-image"
                src={photo.src}
                srcSet={photo.srcSet}
                sizes={GRID_SIZES}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
              />
              <span className="photo-grid-zoom" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox
          photos={photos}
          index={openIndex}
          title={title}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      )}
    </>
  )
}
