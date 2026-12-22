import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getSeo, headTags } from './seo'

/**
 * Sayfa değiştikçe <title> ve SEO etiketlerini günceller.
 * Hazır HTML'de (prerender) etiketler zaten doğrudur; burada yalnızca site içi gezinmede
 * yeni sayfanın bilgileri yazılır. Bir şey çizmez.
 */
export default function SeoManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = getSeo(pathname)
    document.title = seo.title

    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    for (const { tag, attrs, text } of headTags(seo)) {
      const el = document.createElement(tag)
      for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value)
      if (text) el.textContent = text
      el.setAttribute('data-seo', '')
      document.head.append(el)
    }
  }, [pathname])

  return null
}
