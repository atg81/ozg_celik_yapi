/**
 * Teklif formu kuralları — tarayıcıdaki form ve sunucu tarafı (server/teklif.js) aynı
 * dosyayı kullanır; böylece iki taraftaki doğrulama ve hata mesajları hep aynı kalır.
 */

/** Proje türü seçenekleri (sunucu yalnızca bu değerleri kabul eder) */
export const PROJECT_TYPES = [
  { value: 'fabrika', label: 'Çelik Fabrika Binası' },
  { value: 'endustriyel', label: 'Endüstriyel Tesis' },
  { value: 'depo', label: 'Depo / Antrepo' },
  { value: 'spor', label: 'Spor Tesisi' },
  { value: 'hangar', label: 'Hangar' },
  { value: 'cati', label: 'Çelik Çatı' },
  { value: 'diger', label: 'Diğer' },
]

/** Alanların en fazla karakter sayısı (formdaki maxLength ve sunucu kontrolü) */
export const MAX_LENGTH = {
  fullName: 100,
  company: 150,
  email: 254,
  phone: 40,
  tonnage: 100,
  notes: 5000,
}

const REQUIRED = 'Bu alan zorunludur.'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Form alanlarını doğrular.
 * @param {Record<string, string>} form
 * @returns {Record<string, string>} hatalı alanlar ve mesajları (boşsa form geçerlidir)
 */
export function validateQuote(form) {
  const value = (field) => String(form[field] ?? '').trim()
  const errs = {}

  if (!value('fullName')) errs.fullName = REQUIRED
  if (!value('company')) errs.company = REQUIRED
  if (!value('email')) {
    errs.email = REQUIRED
  } else if (!EMAIL_RE.test(value('email'))) {
    errs.email = 'Geçerli bir e-posta adresi girin.'
  }
  if (!value('phone')) errs.phone = REQUIRED
  if (!PROJECT_TYPES.some((type) => type.value === form.projectType)) {
    errs.projectType = 'Proje türü seçiniz.'
  }
  if (!value('notes')) errs.notes = REQUIRED

  for (const [field, max] of Object.entries(MAX_LENGTH)) {
    if (!errs[field] && value(field).length > max) {
      errs[field] = `En fazla ${max.toLocaleString('tr-TR')} karakter girilebilir.`
    }
  }
  return errs
}
