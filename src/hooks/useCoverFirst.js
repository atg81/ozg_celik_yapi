import { useEffect, useState } from 'react'

/**
 * Önce kapak, sonra ızgara fotoğrafları yüklensin.
 *
 * Tarayıcı, ekranın altındaki "lazy" fotoğrafları da biraz önceden indirir; yavaş bağlantıda
 * bunlar kapakla aynı hattı paylaşıp onu geciktirir. Izgara bu yüzden kapak inene kadar bekler,
 * sonrasında fotoğraflar yine ekrana yaklaştıkça yüklenir.
 *
 * Ziyaretçi kapak inmeden sayfayı kaydırırsa beklenmez: artık görünen alan ızgaradır.
 *
 * Hazır HTML'de (prerender) kapak, React sayfayı canlandırmadan önce inmiş olabilir; o zaman
 * onLoad hiç gelmez. ref bu durumu yakalar: görsel zaten inmişse ızgara hemen açılır.
 *
 * @param {string} [coverSrc] kapağın adresi; kapak yoksa beklenmez
 * @returns {[boolean, {ref: Function, onLoad: Function, onError: Function}]} [ızgara yüklenebilir mi, kapak <img> özellikleri]
 */
export function useCoverFirst(coverSrc) {
  // Adres tutulur: başka projeye geçilince yeni kapak için kendiliğinden yeniden beklenir
  const [releasedSrc, setReleasedSrc] = useState(null)
  const ready = !coverSrc || releasedSrc === coverSrc

  useEffect(() => {
    if (ready) return

    // Sayfa açılışında en üste dönüş de "scroll" olayı üretir; o sayılmaz
    const handleScroll = () => {
      if (window.scrollY > 0) setReleasedSrc(coverSrc)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [ready, coverSrc])

  const release = () => setReleasedSrc(coverSrc)
  const ref = (img) => {
    if (img?.complete) release()
  }
  return [ready, { ref, onLoad: release, onError: release }]
}
