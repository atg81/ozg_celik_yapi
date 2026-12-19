// Telefon ve tablet sınırları, sayfalardaki CSS kırılma noktalarıyla uyumludur
const PHONE = '(max-width: 480px)'
const TABLET = '(max-width: 1024px)'

/** İstenen genişlikteki kopya; yoksa bir sonraki büyük kopya, o da yoksa en büyüğü */
const pick = (variants, width) => variants.find((v) => v.w >= width) ?? variants.at(-1)

/**
 * ResponsiveImage — ekrana uygun WebP kopyasını yükler
 *
 * Telefonda 480, tablette 960 px'lik kopya kullanılır; masaüstünde tarayıcı
 * `sizes` değerine göre 480 / 960 / 1600 arasından seçer.
 *
 * 3× ekranlı telefonlarda 480 px fark edilir biçimde yumuşak kalır (kart ~1.000 ekran pikseli
 * ister). Bu telefonlar, ekrana yaklaştıkça yüklenen (loading="lazy") görsellerde 960 px'i alır;
 * ilk ekranda inen görseller açılış hızı için küçük kalır.
 *
 * Props:
 *  - image : getImage() / getPhoto() çıktısı
 *  - sizes : görselin masaüstündeki genişliği
 *  - phone, tablet: kopya genişliği. Dikey ekranı dolduran kapaklar, görsel yüksekliğe göre
 *    büyütüldüğü için bir üst kopyayı ister.
 *  - diğerleri doğrudan <img>'e geçer (alt, className, loading…)
 */
export default function ResponsiveImage({ image, sizes, phone = 480, tablet = 960, ...imgProps }) {
  const { src, srcSet, variants, width, height } = image
  const phoneDense = imgProps.loading === 'lazy' ? Math.max(phone, 960) : phone

  return (
    <picture style={{ display: 'contents' }}>
      <source
        media={PHONE}
        srcSet={`${pick(variants, phone).url} 2x, ${pick(variants, phoneDense).url} 3x`}
      />
      <source media={TABLET} srcSet={pick(variants, tablet).url} />
      <img
        {...imgProps}
        sizes={sizes}
        srcSet={srcSet}
        src={src}
        width={width}
        height={height}
        decoding="async"
      />
    </picture>
  )
}
