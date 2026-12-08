import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import { firebaseReady } from './firebase-config';
import type { Lang } from '@/content/types';
import { toE164 } from './validate';

export class WaitlistError extends Error {
  constructor(public code: 'required' | 'phone' | 'consent' | 'failed' | 'unavailable') { super(code); }
}
export interface WaitlistInput { name: string; phone: string; src: string; consent: boolean }
export type WaitlistCheck = { ok: true; value: { name: string; phone: string; src: string } } | { ok: false; reason: 'required' | 'phone' | 'consent' };

/** Traffic source tag from ?src= (e.g. fb-ad-1, school-xyz). Letters, digits, dash, underscore only. */
export const cleanSrc = (s: unknown) => String(s ?? '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || 'direct';

export function checkWaitlist(raw: Partial<WaitlistInput>): WaitlistCheck {
  const name = String(raw.name ?? '').trim().slice(0, 80);
  const phone = String(raw.phone ?? '').trim().slice(0, 30);
  if (!name || !phone) return { ok: false, reason: 'required' };
  const e164 = toE164(phone);
  if (!e164 || !/^\+8801[0-9]{9}$/.test(e164)) return { ok: false, reason: 'phone' };
  if (!raw.consent) return { ok: false, reason: 'consent' };
  return { ok: true, value: { name, phone: e164, src: cleanSrc(raw.src) } };
}

const withTimeout = <T,>(p: Promise<T>, ms = 15000) =>
  Promise.race([p, new Promise<never>((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);

export async function joinWaitlist(raw: Partial<WaitlistInput>, lang: Lang): Promise<void> {
  const c = checkWaitlist(raw);
  if (!c.ok) throw new WaitlistError(c.reason);
  if (!firebaseReady) throw new WaitlistError('unavailable');
  try {
    await withTimeout(addDoc(collection(db(), 'waitlist'), { ...c.value, lang, status: 'new', createdAt: serverTimestamp() }));
  } catch { throw new WaitlistError('failed'); }
}
