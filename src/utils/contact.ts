export const PHONE_DISPLAY = '+966 55 964 3637';
export const PHONE_TEL = 'tel:+966559643637';
export const PHONE_RAW = '966559643637';
export const EMAIL = 'abu.bakkar.ac.service@gmail.com';
export const EMAIL_LINK = `mailto:${EMAIL}`;
export const ADDRESS = 'Muhayil, Asir Province, Saudi Arabia';
export const COMPANY = 'AB Cooling and Appliance Services';

export function whatsappLink(message: string): string {
  return `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(message)}`;
}
