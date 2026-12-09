import { GUIDES, getGuide } from '@/lib/guides';
import { OG_SIZE, renderCard } from '../../_og/render';

export const alt = 'App Store rejection guide by Titanix Studio';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug)!;
  return renderCard({
    kicker: `App Review guide · Guideline ${g.code}`,
    title: g.name,
    subtitle: 'What the rejection means and how to fix it.',
  });
}
