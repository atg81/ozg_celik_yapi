import './Kvkk.css'

/**
 * Şirket bilgileri — "Veri Sorumlusu" ve "Başvuru ve İletişim" bölümlerinde kullanılır.
 * Bir bilgi değiştiğinde yalnızca buradaki değeri güncellemek yeterlidir.
 * Değeri boş bırakılan satır sayfada gösterilmez.
 */
const COMPANY = {
  brand: 'ÖZG ÇELİK YAPI',
  tradeName: 'ÖZG ÇELİK YAPI',
  address: 'Çerkez Taşköprü, Düzce, Türkiye',
  phone: '+90 (534) 778 83 57',
  email: 'ozgcelikozgurunal@hotmail.com',
}

const LAST_UPDATED = '25.12.2026'

const mailHref = `mailto:${COMPANY.email}`
// Telefon, yalnızca gerçek bir numara yazıldığında tıklanabilir bağlantı olur
const phoneDigits = COMPANY.phone.replace(/[^\d+]/g, '')
const telHref = phoneDigits ? `tel:${phoneDigits}` : undefined

// 1. bölümdeki veri sorumlusu bilgileri (boş olanlar gösterilmez)
const CONTROLLER_ROWS = [
  { label: 'Ticari Unvan', value: COMPANY.tradeName },
  { label: 'Marka', value: COMPANY.brand },
  { label: 'Adres', value: COMPANY.address },
  { label: 'Telefon', value: COMPANY.phone, href: telHref },
  { label: 'E-posta', value: COMPANY.email, href: mailHref },
].filter((row) => row.value)

/**
 * KVKK Aydınlatma Metni sayfası — /kvkk
 * Metin, şirketin onayladığı hâliyle aynen yer alır; içerik değişikliği yalnızca şirket onayıyla yapılmalıdır.
 */
export default function Kvkk() {
  return (
    <main className="kvkk-page">
      {/* ─── 1. ÜST BAŞLIK ─── */}
      <header className="kvkk-header">
        <div className="kvkk-container">
          <h1 className="kvkk-title">
            KİŞİSEL VERİLERİN KORUNMASI VE İŞLENMESİ HAKKINDA AYDINLATMA METNİ
          </h1>
          <p className="kvkk-intro">
            <strong>{COMPANY.brand}</strong> olarak kişisel verilerinizin güvenliğine ve gizliliğine
            önem veriyoruz. Bu aydınlatma metni, internet sitemiz üzerinden bizimle iletişime
            geçtiğinizde veya teklif talebinde bulunduğunuzda kişisel verilerinizin işlenmesine ilişkin
            sizi bilgilendirmek amacıyla hazırlanmıştır.
          </p>
        </div>
      </header>

      {/* ─── 2. METİN ─── */}
      <div className="kvkk-body">
        <div className="kvkk-container">
          <article className="kvkk-document" aria-label="KVKK Aydınlatma Metni">
            <section className="kvkk-section" aria-labelledby="kvkk-1">
              <h2 id="kvkk-1" className="kvkk-section-title">
                <span className="kvkk-section-no">1.</span> Veri Sorumlusu
              </h2>
              <p>
                6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında kişisel verileriniz,
                veri sorumlusu sıfatıyla aşağıda bilgileri bulunan {COMPANY.brand} tarafından
                işlenmektedir.
              </p>
              <ul className="kvkk-list">
                {CONTROLLER_ROWS.map((row) => (
                  <li key={row.label}>
                    <strong>{row.label}:</strong>{' '}
                    {row.href ? (
                      <a href={row.href} className="kvkk-link">{row.value}</a>
                    ) : (
                      row.value
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section className="kvkk-section" aria-labelledby="kvkk-2">
              <h2 id="kvkk-2" className="kvkk-section-title">
                <span className="kvkk-section-no">2.</span> İşlenen Kişisel Verileriniz
              </h2>
              <p>
                İnternet sitemizdeki iletişim ve teklif talep formları aracılığıyla aşağıdaki kişisel
                verileriniz işlenebilir:
              </p>
              <ul className="kvkk-list">
                <li>Kimlik bilgileri: Ad ve soyad.</li>
                <li>İletişim bilgileri: Telefon numarası ve e-posta adresi.</li>
                <li>Müşteri işlem bilgileri: Talep, mesaj ve proje hakkında paylaştığınız bilgiler.</li>
                <li>
                  İşlem güvenliği bilgileri: İnternet sitesinin güvenliğinin sağlanması amacıyla teknik
                  olarak kaydedilebilen IP adresi ve bağlantı kayıtları (kullanılması hâlinde).
                </li>
              </ul>
            </section>

            <section className="kvkk-section" aria-labelledby="kvkk-3">
              <h2 id="kvkk-3" className="kvkk-section-title">
                <span className="kvkk-section-no">3.</span> Kişisel Verilerinizin İşlenme Amaçları
              </h2>
              <p>Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
              <ul className="kvkk-list">
                <li>Teklif ve fiyat taleplerinizi değerlendirmek.</li>
                <li>İletişim taleplerinizi yanıtlamak.</li>
                <li>Proje ve hizmetlerimiz hakkında sizinle iletişim kurmak.</li>
                <li>Talep ve başvurularınızı takip etmek.</li>
                <li>İnternet sitesinin güvenliğini sağlamak.</li>
                <li>İlgili mevzuattan kaynaklanan yükümlülükleri yerine getirmek.</li>
              </ul>
            </section>

            <section className="kvkk-section" aria-labelledby="kvkk-4">
              <h2 id="kvkk-4" className="kvkk-section-title">
                <span className="kvkk-section-no">4.</span> Kişisel Verilerinizin İşlenmesinin Hukuki
                Sebepleri
              </h2>
              <p>
                Kişisel verileriniz, KVKK'nın 5. maddesinde belirtilen kişisel veri işleme şartları
                kapsamında işlenmektedir.
              </p>
              <p>
                Bu kapsamda verileriniz; bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması,
                veri sorumlusunun hukuki yükümlülüklerini yerine getirmesi, bir hakkın tesisi,
                kullanılması veya korunması ve ilgili durumlarda veri sorumlusunun meşru menfaatleri
                için veri işlemenin zorunlu olması hukuki sebeplerine dayanılarak işlenebilir.
              </p>
              <p>Her veri işleme faaliyeti bakımından uygun hukuki sebep ayrıca değerlendirilir.</p>
            </section>

            <section className="kvkk-section" aria-labelledby="kvkk-5">
              <h2 id="kvkk-5" className="kvkk-section-title">
                <span className="kvkk-section-no">5.</span> Kişisel Verilerinizin Aktarılması
              </h2>
              <p>
                Kişisel verileriniz, yukarıda belirtilen amaçların gerçekleştirilmesi için gerekli
                olduğu ölçüde ve KVKK'nın 8. ve 9. maddelerine uygun olarak;
              </p>
              <ul className="kvkk-list">
                <li>İletişim ve e-posta hizmeti sağlayıcılarına,</li>
                <li>Bilgi teknolojileri ve teknik altyapı hizmeti sağlayıcılarına,</li>
                <li>Kanunen yetkili kamu kurum ve kuruluşlarına,</li>
                <li>Hukuki yükümlülüklerin yerine getirilmesi gerektiğinde ilgili yetkili mercilere</li>
              </ul>
              <p>aktarılabilir.</p>
              <p>Kişisel verileriniz, belirtilen amaçlar dışında üçüncü kişilerle paylaşılmaz.</p>
            </section>

            <section className="kvkk-section" aria-labelledby="kvkk-6">
              <h2 id="kvkk-6" className="kvkk-section-title">
                <span className="kvkk-section-no">6.</span> Kişisel Verilerinizin Toplanma Yöntemi
              </h2>
              <p>
                Kişisel verileriniz, internet sitemizde bulunan iletişim ve teklif talep formları
                aracılığıyla elektronik ortamda, otomatik veya kısmen otomatik yöntemlerle
                toplanmaktadır.
              </p>
            </section>

            <section className="kvkk-section" aria-labelledby="kvkk-7">
              <h2 id="kvkk-7" className="kvkk-section-title">
                <span className="kvkk-section-no">7.</span> Kişisel Verilerinizin Saklanma Süresi
              </h2>
              <p>
                Kişisel verileriniz, işlenme amaçlarının gerektirdiği süre boyunca ve ilgili mevzuatta
                öngörülen yasal saklama süreleri dikkate alınarak muhafaza edilir.
              </p>
              <p>
                Saklama süresinin sona ermesi veya kişisel verilerin işlenmesini gerektiren sebeplerin
                ortadan kalkması hâlinde kişisel verileriniz, ilgili mevzuata uygun şekilde silinir, yok
                edilir veya anonim hâle getirilir.
              </p>
            </section>

            <section className="kvkk-section" aria-labelledby="kvkk-8">
              <h2 id="kvkk-8" className="kvkk-section-title">
                <span className="kvkk-section-no">8.</span> KVKK Kapsamındaki Haklarınız
              </h2>
              <p>KVKK'nın 11. maddesi kapsamında kişisel verilerinizle ilgili olarak;</p>
              <ul className="kvkk-list">
                <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
                <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
                <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
                <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
                <li>Eksik veya yanlış işlenmiş olması hâlinde düzeltilmesini isteme,</li>
                <li>KVKK'da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
                <li>Yapılan işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
                <li>
                  Münhasıran otomatik sistemler vasıtasıyla analiz edilmesi sonucu aleyhinize bir
                  sonucun ortaya çıkmasına itiraz etme,
                </li>
                <li>
                  Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep
                  etme
                </li>
              </ul>
              <p>haklarına sahipsiniz.</p>
            </section>

            <section className="kvkk-section" aria-labelledby="kvkk-9">
              <h2 id="kvkk-9" className="kvkk-section-title">
                <span className="kvkk-section-no">9.</span> Başvuru ve İletişim
              </h2>
              <p>
                KVKK kapsamındaki haklarınızı kullanmak için taleplerinizi, ilgili mevzuatta belirtilen
                usul ve esaslara uygun olarak aşağıdaki iletişim adresine iletebilirsiniz.
              </p>
              <p>
                <strong>E-posta:</strong>{' '}
                <a href={mailHref} className="kvkk-link">{COMPANY.email}</a>
              </p>
              {COMPANY.address && (
                <p>
                  <strong>Adres:</strong> {COMPANY.address}
                </p>
              )}
              {COMPANY.phone && (
                <p>
                  <strong>Telefon:</strong>{' '}
                  {telHref ? (
                    <a href={telHref} className="kvkk-link">{COMPANY.phone}</a>
                  ) : (
                    COMPANY.phone
                  )}
                </p>
              )}
              <p>
                Başvurularınız, KVKK ve ilgili mevzuat hükümleri kapsamında değerlendirilerek yasal
                süreler içerisinde sonuçlandırılacaktır.
              </p>
            </section>

            <footer className="kvkk-signature">
              <p className="kvkk-signature-brand">{COMPANY.brand}</p>
              <p className="kvkk-signature-date">Son güncelleme tarihi: {LAST_UPDATED}</p>
            </footer>
          </article>
        </div>
      </div>
    </main>
  )
}
