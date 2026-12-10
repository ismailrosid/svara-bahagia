export function formatRupiah(amount: number): string {
  return `Rp${Math.max(0, Math.round(amount || 0)).toLocaleString('id-ID')}`
}

export function getEffectivePrice(price: number, discountedPrice?: number | null): number {
  if (discountedPrice !== null && discountedPrice !== undefined && discountedPrice > 0) {
    return discountedPrice
  }
  return price
}

export function formatIndonesianDate(dateStr: string): string {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const LABEL_MAP: Record<string, string> = {
  waiting_payment: 'Waiting Payment',
  pending_verification: 'Pending Verification',
  bank_transfer: 'Transfer Bank',
  e_wallet: 'E-Wallet',
  qris: 'QRIS',
  super_admin: 'Super Admin',
  original_screenshot: 'Original Screenshot',
  edited_screenshot: 'Edited Screenshot',
  catalogue_thumbnail: 'Catalogue Thumbnail',
}

export function formatUiLabel(raw: string | null | undefined): string {
  if (!raw) return '-'
  const key = raw.trim()
  if (LABEL_MAP[key]) return LABEL_MAP[key]
  return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}
