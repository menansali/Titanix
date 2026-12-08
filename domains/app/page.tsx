import type { Metadata } from 'next';
import { Mark } from '@/components/Mark';
import { SITES, STUDIO } from '@/lib/sites';

/* Shown on a host that is none of the five domains (e.g. the *.vercel.app URL). */
export const metadata: Metadata = {
  title: 'Наскоро · Titanix Studio',
  robots: { index: false, follow: true },
};

export default function Index() {
  return (
    <main className="index">
      <div className="index-card">
        <a className="badge" href={STUDIO.url}>
          <Mark size={18} />
          <span>Titanix Studio</span>
        </a>
        <h1>Наскоро</h1>
        <ul>
          {SITES.map((s) => (
            <li key={s.key}>
              <a href={`https://${s.domain}`}>
                {s.domain} <span>{s.lineEn}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
