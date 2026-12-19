// Telefon ve tablet sınırları, sayfalardaki CSS kırılma noktalarıyla uyumludur
const PHONE = '(max-width: 480px)'
const TABLET = '(max-width: 1024px)'

/** İstenen genişlikteki kopya; yoksa bir sonraki büyük kopya, o da yoksa en büyüğü */
const pick = (variants, width) => variants.find((v) => v.w >= width) ?? variants.at(-1)

/**
 * ResponsiveImage — ekrana uygun WebP kopyasını yükler
 *
 * Telefonda 480, tablette 960 px'lik kopya kullanılır; masaüstünde tarayıcı
 * `sizes` değerine göre 960 / 1600 arasından seçer.
 *
 * Props:
 *  - image : getImage() / getPhoto() çıktısı
 *  - sizes : görselin masaüstündeki genişliği
 *  - phone, tablet: kopya genişliği. Dikey ekranı dolduran kapaklar, görsel yüksekliğe göre
 *    büyütüldüğü için bir üst kopyayı ister.
 *  - diğerleri doğrudan <img>'e geçer (alt, className, loading…)
 */
export default function ResponsiveImage({ image, sizes, phone = 480, tablet = 960, ...imgProps }) {
  const { src, variants, width, height } = image
  const desktop = variants.filter((v) => v.w > 480)

  return (
    <picture style={{ display: 'contents' }}>
      <source media={PHONE} srcSet={pick(variants, phone).url} />
      <source media={TABLET} srcSet={pick(variants, tablet).url} />
      <img
        {...imgProps}
        sizes={sizes}
        srcSet={desktop.map((v) => `${v.url} ${v.w}w`).join(', ')}
        src={src}
        width={width}
        height={height}
        decoding="async"
      />
    </picture>
  )
}
