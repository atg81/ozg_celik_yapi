import { useState } from 'react'
import Lightbox from './Lightbox'
import './PhotoGrid.css'

// Bir fotoğrafın ızgarada gösterildiği genişlik (tarayıcı uygun boyutu seçer).
// Kare 4:3'tür; daha geniş fotoğraflar kareyi doldurmak için büyütülüp yanlardan kırpılır, bu
// yüzden kareden daha geniş bir kopya gerekir (16:9 → 1,33 kat).
const CELL_RATIO = 4 / 3

const gridSizes = ({ width, height }) => {
  const zoom = Math.max(1, width / height / CELL_RATIO).toFixed(3)
  return [
    `(max-width: 640px) calc((100vw - 40px) * ${zoom})`,
    `(max-width: 1024px) calc((50vw - 39px) * ${zoom})`,
    `calc(min(33.3vw - 50px, 480px) * ${zoom})`,
  ].join(', ')
}

// Telefon ve tablette küçük resimler için 960px'lik kopya yeterlidir: yoğun ekranlı telefonlar
// 1600px'i seçip gereksiz veri indirmesin. Lightbox'ta fotoğraf yine tam çözünürlükte açılır.
const mobileSrcSet = (photo) =>
  photo.variants.filter((v) => v.w <= 960).map((v) => `${v.url} ${v.w}w`).join(', ')

/**
 * PhotoGrid — fotoğraf ızgarası + Lightbox
 *
 * Props:
 *  - photos: getPhotos() çıktısı
 *  - title : Lightbox alt yazısı (isteğe bağlı)
 *  - ready : false iken yalnızca boş kareler çizilir, fotoğraf indirilmez (bkz. useCoverFirst).
 *            Karelerin yeri ve boyutu değişmez.
 *
 * Masaüstünde 3, tablette 2, mobilde 1 sütun.
 * Kareler sabit 4:3 oranındadır; fotoğraf kırpılır ama esnetilmez.
 * Tıklanan fotoğraf Lightbox'ta tam hâliyle açılır.
 */
export default function PhotoGrid({ photos, title, ready = true }) {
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
              {ready && (
                <picture style={{ display: 'contents' }}>
                  <source media="(max-width: 1024px)" srcSet={mobileSrcSet(photo)} sizes={gridSizes(photo)} />
                  <img
                    className="photo-grid-image"
                    loading="lazy"
                    sizes={gridSizes(photo)}
                    srcSet={photo.srcSet}
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    decoding="async"
                  />
                </picture>
              )}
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
