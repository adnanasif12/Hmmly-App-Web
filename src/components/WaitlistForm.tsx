'use client';

import { useRef, useState, type FormEvent } from 'react';
import type { Lang } from '@/content/types';
import { WaitlistError, cleanSrc, joinWaitlist } from '@/lib/waitlist';
import { throttle } from '@/lib/validate';
import { btnStyle, fieldStyle, labelStyle, msgStyle } from './PageShell';

const T = {
  en: {
    name: 'Your name', phone: 'Mobile number (01XXXXXXXXX)', consent: 'I agree that Thinkflies may SMS me once when the app is ready. I can ask to be removed at any time.',
    join: 'Put me on the list', sending: 'Saving…', ok: 'You are on the list! We will message you the moment Thinkflies is ready.',
    required: 'Please fill in your name and number.', phoneBad: 'Please enter a Bangladeshi mobile number, like 01712345678.', consentBad: 'Please tick the box so we may message you.',
    failed: 'Sorry, we could not save that. Please try again in a moment.', wait: 'Please wait a minute before trying again.',
  },
  bn: {
    name: 'আপনার নাম', phone: 'মোবাইল নম্বর (01XXXXXXXXX)', consent: 'অ্যাপ তৈরি হলে Thinkflies আমাকে একবার এসএমএস পাঠাতে পারে, এতে আমি রাজি। চাইলে যেকোনো সময় তালিকা থেকে নাম সরাতে পারব।',
    join: 'তালিকায় নাম লেখান', sending: 'সংরক্ষণ হচ্ছে…', ok: 'আপনার নাম তালিকায় উঠেছে! Thinkflies চালু হলেই আপনাকে জানাব।',
    required: 'নাম ও নম্বর দিন।', phoneBad: 'বাংলাদেশের মোবাইল নম্বর দিন, যেমন 01712345678।', consentBad: 'বার্তা পাঠাতে পারার জন্য বক্সে টিক দিন।',
    failed: 'দুঃখিত, সংরক্ষণ করা যায়নি। একটু পরে আবার চেষ্টা করুন।', wait: 'আবার চেষ্টার আগে এক মিনিট অপেক্ষা করুন।',
  },
} as const;

let last = 0;
const store = { get: () => last, set: (n: number) => { last = n; } };

export function WaitlistForm({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | string>('idle');
  const hp = useRef<HTMLInputElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (hp.current?.value) { setState('ok'); return; }
    if (!throttle(store, 30_000)) { setState(t.wait); return; }
    setState('busy');
    try {
      const src = cleanSrc(new URLSearchParams(window.location.search).get('src'));
      await joinWaitlist({ name: String(f.get('name') ?? ''), phone: String(f.get('phone') ?? ''), consent: f.get('consent') === 'on', src }, lang);
      setState('ok');
      form.reset();
    } catch (err) {
      last = 0;
      const code = err instanceof WaitlistError ? err.code : 'failed';
      setState(code === 'required' ? t.required : code === 'phone' ? t.phoneBad : code === 'consent' ? t.consentBad : t.failed);
    }
  }

  return (
    <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <label style={labelStyle}>{t.name}<input name="name" autoComplete="name" maxLength={80} required style={fieldStyle} /></label>
      <label style={labelStyle}>{t.phone}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={30} required style={fieldStyle} /></label>
      <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 15, lineHeight: 1.5 }}>
        <input name="consent" type="checkbox" style={{ width: 22, height: 22, marginTop: 2, flex: 'none' }} /><span>{t.consent}</span>
      </label>
      <input ref={hp} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <div><button type="submit" disabled={state === 'busy'} style={{ ...btnStyle, opacity: state === 'busy' ? 0.6 : 1 }}>{state === 'busy' ? t.sending : t.join}</button></div>
      <div role="status" aria-live="polite">
        {state === 'ok' && <p style={msgStyle(true)}>{t.ok}</p>}
        {state !== 'idle' && state !== 'busy' && state !== 'ok' && <p style={msgStyle(false)}>{state}</p>}
      </div>
    </form>
  );
}
