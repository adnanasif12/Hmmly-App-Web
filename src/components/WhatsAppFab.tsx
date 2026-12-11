'use client';
import { usePathname } from 'next/navigation';
import { waLink } from '@/lib/site';

/** Floating WhatsApp button, bottom right. It hops gently every few seconds (see .hm-wa in globals.css). */
export function WhatsAppFab() {
  const path = usePathname() ?? '';
  if (path.startsWith('/admin')) return null;
  const lang = path.startsWith('/bn') ? 'bn' : 'en';
  return (
    <a className="hm-wa" href={waLink(lang)} target="_blank" rel="noopener noreferrer"
      aria-label={lang === 'bn' ? 'হোয়াটসঅ্যাপে মেসেজ করুন' : 'Chat on WhatsApp'}>
      <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9.2 8.2c.3 2.7 2.9 5.3 5.6 5.6l1.2-1.2-1.9-1.1-.9.7c-.9-.4-1.9-1.4-2.3-2.3l.7-.9-1.1-1.9z" fill="#fff"/>
      </svg>
    </a>
  );
}
