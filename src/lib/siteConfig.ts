export const SITE_CONFIG = {
  brandName: 'TeleStack Technologies',
  shortName: 'TeleStack',
  domain: 'telestacktech.com',
  email: 'aravinth@telestacktech.com',
  msmeReg: 'UDYAM-TN-16-0026610',
  /**
   * Optional country-code + digits only, e.g. "919876543210".
   * Set NEXT_PUBLIC_WHATSAPP_NUMBER / NEXT_PUBLIC_PHONE_NUMBER in .env.local or Vercel.
   */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(
    /[^\d]/g,
    '',
  ),
  phoneNumber: (process.env.NEXT_PUBLIC_PHONE_NUMBER ?? '').trim(),
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (SITE_CONFIG.whatsappNumber) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}
