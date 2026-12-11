import type { Lang } from '@/content/types';

/** Change these when the real domain / store listing / mailbox exist. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hmmly.app').replace(/\/$/, '');
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.hmmly.hmmly';
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? '';
/** WhatsApp number for support, digits only with country code (e.g. 8801XXXXXXXXX). Override with NEXT_PUBLIC_WHATSAPP. */
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP ?? '8801929829031').replace(/\D/g, '');
export const waLink = (lang: Lang) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lang === 'bn' ? 'হ্যালো Thinkflies! আমার একটা প্রশ্ন আছে।' : 'Hello Thinkflies! I have a question.')}`;
export const ADMIN_EMAILS = (process.env.NEXT_PUBLIC_ADMIN_EMAILS ?? 'subscriptionstructlab@gmail.com,ashibadnan42@gmail.com').split(',').map((s) => s.trim().toLowerCase());

export const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700&family=Baloo+Da+2:wght@500;600;700&family=Nunito:wght@400;600;700&family=Anek+Bangla:wght@400;500;600;700&display=swap';

export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', bn: 'bn_BD' };
export const other = (l: Lang): Lang => (l === 'en' ? 'bn' : 'en');

/** Book store. PLACEHOLDER prices (BDT): change before launch. */
export const BOOK_PRICE = Number(process.env.NEXT_PUBLIC_BOOK_PRICE ?? 299);
export const BOOK_DELIVERY = Number(process.env.NEXT_PUBLIC_BOOK_DELIVERY ?? 60);
/** Order e-mail via EmailJS (free tier). Leave unset to skip the e-mail; orders are still saved and shown in /admin/. */
export const EMAILJS = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '',
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '',
  key: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '',
  to: process.env.NEXT_PUBLIC_ORDER_EMAIL ?? '',
};
