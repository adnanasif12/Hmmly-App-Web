import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell, cardStyle, h1Style } from '@/components/PageShell';
import { ui } from '@/content/pages';
import { asLang } from '@/lib/content';
import { metaFor } from '@/lib/seo';
import { SUPPORT_EMAIL, waLink } from '@/lib/site';

type P = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const l = asLang((await params).lang);
  return l ? metaFor(l, 'contact') : {};
}
export default async function Page({ params }: P) {
  const lang = asLang((await params).lang);
  if (!lang) notFound();
  const u = ui[lang];
  return (
    <PageShell lang={lang} page="contact">
      <h1 style={h1Style}>{u.contactTitle}</h1>
      <p style={{ fontSize: 18, lineHeight: 1.6, margin: '0 0 24px' }}>{u.contactLead}</p>
      <div style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
        <a href={waLink(lang)} target="_blank" rel="noopener noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 56, padding: '0 28px', borderRadius: 999, background: '#25D366', color: '#08331A', fontWeight: 700, fontSize: 18, textDecoration: 'none' }}>
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#08331A" strokeWidth="1.8" strokeLinejoin="round"/><path d="M9.2 8.2c.3 2.7 2.9 5.3 5.6 5.6l1.2-1.2-1.9-1.1-.9.7c-.9-.4-1.9-1.4-2.3-2.3l.7-.9-1.1-1.9z" fill="#08331A"/></svg>
          {lang === 'bn' ? 'হোয়াটসঅ্যাপে লিখুন' : 'Chat on WhatsApp'}
        </a>
        <p style={{ margin: 0, fontSize: 15, color: '#62625C' }}>{lang === 'bn' ? 'বাটনে চাপ দিলে হোয়াটসঅ্যাপ খুলবে, একটা শুরুর বার্তা লেখা থাকবে।' : 'The button opens WhatsApp with a short starting message ready to send.'}</p>
      </div>
      <p style={{ fontSize: 14, color: '#62625C', marginTop: 16 }}>
        {lang === 'bn' ? 'আপনার বার্তা শুধু উত্তর দিতে ব্যবহার করা হবে।' : 'Your message is used only to reply to you.'} <a href={`/${lang}/privacy/`}>{lang === 'bn' ? 'গোপনীয়তা নীতি' : 'Privacy policy'}</a>
        {SUPPORT_EMAIL && <> · <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></>}
      </p>
    </PageShell>
  );
}
