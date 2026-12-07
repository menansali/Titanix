'use client';

import { useEffect, useState } from 'react';
import { CONTACT } from '@/lib/data';

const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: CONTACT.timeZone });
const day = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: CONTACT.timeZone });

/** Studio time in Skopje. Rendered after mount, so static HTML has no stale time. */
export default function Clock({ variant }: { variant: 'status' | 'widget' }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (variant === 'status') return <span className="tabular-nums">{now ? time.format(now) : ' '}</span>;
  return (
    <>
      <span className="block text-[13px] text-white/70">{now ? day.format(now) : ' '}</span>
      <span className="block font-display text-[44px] font-medium leading-none tracking-[-0.04em] tabular-nums">
        {now ? time.format(now) : ' '}
      </span>
    </>
  );
}
