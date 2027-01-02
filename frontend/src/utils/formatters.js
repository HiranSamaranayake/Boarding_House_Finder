const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'
const API_ORIGIN = API_URL.replace(/\/api\/v\d+\/?$/, '')

export function formatPrice(amount) {
  if (amount == null || Number.isNaN(Number(amount))) {
    return 'N/A'
  }
  return `LKR ${Number(amount).toLocaleString('en-LK')}`
}

export function formatMonthlyRent(amount) {
  const formatted = formatPrice(amount)
  return formatted === 'N/A' ? 'Price unavailable' : `${formatted} / month`
}

export function buildImageUrl(imagePath) {
  if (!imagePath) return ''
  if (/^https?:\/\//i.test(imagePath)) return imagePath
  const normalized = imagePath.startsWith('/') ? imagePath : `/${imagePath}`
  if (normalized.startsWith('/images/')) return normalized
  return `${API_ORIGIN}${normalized}`
}

export function buildWhatsAppUrl(phoneNumber, message = '') {
  if (!phoneNumber) return ''
  const digits = String(phoneNumber).replace(/\D/g, '')
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${query}`
}
