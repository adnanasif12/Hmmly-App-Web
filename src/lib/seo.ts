import type { Metadata } from 'next';
import type { BlogContent, HomeContent, Lang } from '@/content/types';
import { LANGS } from '@/content/types';
import { OG_LOCALE, PLAY_URL, SITE_URL } from './site';

export type PageKey = 'home' | 'blog' | 'books' | 'privacy' | 'contact' | 'delete-account' | 'waitlist';
const PATH: Record<PageKey, string> = { home: '', blog: 'blog/', books: 'books/', privacy: 'privacy/', contact: 'contact/', 'delete-account': 'delete-account/', waitlist: 'waitlist/' };
export const urlOf = (lang: Lang, page: PageKey) => `${SITE_URL}/${lang}/${PATH[page]}`;

export const COPY: Record<Lang, Record<PageKey, { title: string; description: string }>> = {
  en: {
    home: { title: 'Thinkflies: Thinking Games for Kids 3–5 (Bangla & English)', description: 'Free, ad-free app for children aged 3–5. Jonu the firefly has a small problem every day — your child solves it with real things at home.' },
    blog: { title: 'Why Thinkflies? Who it is for, and what children gain | Thinkflies', description: 'How small everyday problems grow big thinking — a plain guide for parents, grandparents and everyone who looks after a little one.' },
    books: { title: 'Brainy Bee Activity Book — Thinkflies Books', description: 'A 33-page printed brain-booster activity book for ages 3–5: mazes, logic, counting and colouring. Order with cash on delivery.' },
    privacy: { title: 'Privacy Policy — Thinkflies', description: 'What Thinkflies keeps about you and your child, why, where it is stored and how to delete it.' },
    contact: { title: 'Contact — Thinkflies', description: 'Questions, ideas or a problem with the app? Write to the Thinkflies team.' },
    waitlist: { title: 'Join the Thinkflies waitlist', description: 'Leave your number and be first to know when Thinkflies, the free thinking-games app for children aged 3–5, is ready.' },
    'delete-account': { title: 'Delete my data — Thinkflies', description: 'A parent can erase everything Thinkflies stores online: child’s nickname and age, progress, gift details and the sign-in.' },
  },
  bn: {
    home: { title: 'Thinkflies: ৩–৫ বছরের শিশুদের ভাবনার খেলা (বাংলা ও ইংরেজি)', description: '৩–৫ বছরের শিশুদের জন্য ফ্রি, বিজ্ঞাপনহীন অ্যাপ। জোনাকি জোনুর প্রতিদিনের ছোট সমস্যা বাচ্চা ঘরের জিনিস দিয়ে সমাধান করে — আপনি পাশে থাকেন।' },
    blog: { title: 'কেন Thinkflies? কাদের জন্য, আর বাচ্চারা কী পায় | Thinkflies', description: 'ঘরের ছোট ছোট সমস্যা কীভাবে বড় ভাবনা তৈরি করে — অভিভাবক, দাদা-দাদি ও শিশুর যত্ন নেওয়া সবার জন্য একটি সহজ গাইড।' },
    books: { title: 'মৌ-এর মগজ খেলা — Thinkflies বই', description: '৩–৫ বছরের জন্য ৩৩ পৃষ্ঠার ছাপানো মগজ খেলার বই: গোলকধাঁধা, যুক্তি, গোনা ও রং করা। ক্যাশ অন ডেলিভারিতে অর্ডার করুন।' },
    privacy: { title: 'গোপনীয়তা নীতি — Thinkflies', description: 'Thinkflies আপনার ও আপনার শিশুর কী তথ্য রাখে, কেন রাখে, কোথায় থাকে আর কীভাবে মুছবেন।' },
    contact: { title: 'যোগাযোগ — Thinkflies', description: 'প্রশ্ন, পরামর্শ বা অ্যাপে সমস্যা? Thinkflies দলকে লিখুন।' },
    waitlist: { title: 'Thinkflies ওয়েটলিস্টে নাম লেখান', description: 'নম্বর দিন, ৩–৫ বছরের শিশুদের ফ্রি ভাবনার খেলার অ্যাপ Thinkflies চালু হলেই সবার আগে জানুন।' },
    'delete-account': { title: 'আমার তথ্য মুছুন — Thinkflies', description: 'অভিভাবক Thinkflies-র অনলাইনে রাখা সব তথ্য মুছে ফেলতে পারেন: শিশুর ডাকনাম ও বয়স, অগ্রগতি, উপহারের তথ্য ও সাইন-ইন।' },
  },
};

export function metaFor(lang: Lang, page: PageKey): Metadata {
  const { title, description } = COPY[lang][page];
  const canonical = urlOf(lang, page);
  const languages: Record<string, string> = Object.fromEntries(LANGS.map((l) => [l, urlOf(l, page)]));
  languages['x-default'] = urlOf('en', page);
  const other = lang === 'en' ? 'bn' : 'en';
  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: page === 'blog' ? 'article' : 'website', url: canonical, siteName: 'Thinkflies', title, description,
      locale: OG_LOCALE[lang], alternateLocale: [OG_LOCALE[other]],
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Thinkflies — Jonu the firefly' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}/og-image.png`] },
    robots: page === 'delete-account' ? { index: false, follow: true } : { index: true, follow: true },
  };
}

const ORG = { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Thinkflies', url: `${SITE_URL}/`, logo: `${SITE_URL}/favicon-192.png` };
const SITE = { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: 'Thinkflies', inLanguage: ['en', 'bn'], publisher: { '@id': `${SITE_URL}/#org` } };

export function homeLd(lang: Lang, c: HomeContent) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORG, SITE,
      { '@type': 'MobileApplication', name: 'Thinkflies', operatingSystem: 'ANDROID', applicationCategory: 'EducationalApplication', description: COPY[lang].home.description, inLanguage: ['en', 'bn'], installUrl: PLAY_URL, downloadUrl: PLAY_URL, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, audience: { '@type': 'PeopleAudience', suggestedMinAge: 3, suggestedMaxAge: 5 }, url: urlOf(lang, 'home'), publisher: { '@id': `${SITE_URL}/#org` } },
      { '@type': 'FAQPage', mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}

export function blogLd(lang: Lang, c: BlogContent) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORG, SITE,
      { '@type': 'BlogPosting', headline: c.t.title, description: COPY[lang].blog.description, inLanguage: lang, mainEntityOfPage: urlOf(lang, 'blog'), image: `${SITE_URL}/og-image.png`, author: { '@id': `${SITE_URL}/#org` }, publisher: { '@id': `${SITE_URL}/#org` }, datePublished: '2026-11-10', dateModified: '2026-11-12' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Thinkflies', item: urlOf(lang, 'home') }, { '@type': 'ListItem', position: 2, name: c.t.title, item: urlOf(lang, 'blog') }] },
    ],
  };
}

/** JSON for a <script type="application/ld+json">: "<" is escaped so content can never close the tag. */
export const ldString = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c');
