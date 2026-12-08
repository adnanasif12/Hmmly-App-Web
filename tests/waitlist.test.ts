import { describe, expect, it } from 'vitest';
import { checkWaitlist, cleanSrc } from '@/lib/waitlist';

describe('waitlist', () => {
  it('accepts a BD mobile and normalises it', () => {
    const r = checkWaitlist({ name: ' Rima ', phone: '০১৭১২-৩৪৫৬৭৮', consent: true, src: 'FB-Ad 1!' });
    expect(r).toEqual({ ok: true, value: { name: 'Rima', phone: '+8801712345678', src: 'fb-ad1' } });
  });
  it('rejects missing fields, bad phones and no consent', () => {
    expect(checkWaitlist({ name: '', phone: '01712345678', consent: true })).toEqual({ ok: false, reason: 'required' });
    expect(checkWaitlist({ name: 'A', phone: '12345', consent: true })).toEqual({ ok: false, reason: 'phone' });
    expect(checkWaitlist({ name: 'A', phone: '+14155550123', consent: true })).toEqual({ ok: false, reason: 'phone' });
    expect(checkWaitlist({ name: 'A', phone: '01712345678', consent: false })).toEqual({ ok: false, reason: 'consent' });
  });
  it('defaults the source', () => { expect(cleanSrc('')).toBe('direct'); });
});
