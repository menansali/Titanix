import { NOTES, getNote } from '@/lib/notes';
import { OG_SIZE, renderCard } from '../../_og/render';

export const alt = 'A note from Titanix Studio';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return NOTES.map((n) => ({ slug: n.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const n = getNote((await params).slug)!;
  return renderCard({ kicker: 'Titanix Studio · Notes', title: n.title, subtitle: n.summary.length > 140 ? undefined : n.summary });
}
