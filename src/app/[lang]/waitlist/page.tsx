import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WaitlistForm } from '@/components/WaitlistForm';
import { PageShell, cardStyle, h1Style } from '@/components/PageShell';
import { asLang } from '@/lib/content';
import { metaFor } from '@/lib/seo';

type P = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const l = asLang((await params).lang);
  return l ? metaFor(l, 'waitlist') : {};
}
const COPY = {
  en: { h1: 'Be first to try Thinkflies', lead: 'Thinkflies is a free, ad-free app for children aged 3–5. Jonu the firefly has a small problem every day, and your child solves it with real things at home. Leave your number and we will message you once, the day it is ready.', privacy: 'Privacy policy', note: 'We use your name and number only to tell you when the app is ready.' },
  bn: { h1: 'Thinkflies সবার আগে ব্যবহার করুন', lead: 'Thinkflies ৩–৫ বছরের শিশুদের জন্য ফ্রি, বিজ্ঞাপনহীন অ্যাপ। জোনাকি জোনুর প্রতিদিনের ছোট সমস্যা বাচ্চা ঘরের জিনিস দিয়ে সমাধান করে। নম্বর দিন, অ্যাপ চালু হওয়ার দিন একবার জানাব।', privacy: 'গোপনীয়তা নীতি', note: 'আপনার নাম ও নম্বর শুধু অ্যাপ চালুর খবর দিতে ব্যবহার করা হবে।' },
} as const;
export default async function Page({ params }: P) {
  const lang = asLang((await params).lang);
  if (!lang) notFound();
  const c = COPY[lang];
  return (
    <PageShell lang={lang} page="waitlist">
      <h1 style={h1Style}>{c.h1}</h1>
      <p style={{ fontSize: 18, lineHeight: 1.6, margin: '0 0 24px' }}>{c.lead}</p>
      <div style={cardStyle}><WaitlistForm lang={lang} /></div>
      <p style={{ fontSize: 14, color: '#62625C', marginTop: 16 }}>{c.note} <a href={`/${lang}/privacy/`}>{c.privacy}</a></p>
    </PageShell>
  );
}
