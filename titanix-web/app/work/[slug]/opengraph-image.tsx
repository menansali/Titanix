import { PROJECTS } from '@/lib/data';
import { SCREENS } from '@/lib/screens';
import { OG_SIZE, renderCard } from '../../_og/render';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Titanix Studio case study';

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug)!;
  return renderCard({
    kicker: `Case study · ${p.category.split(' · ')[0]}`,
    title: p.title.split(':')[0],
    subtitle: p.caseStudy?.tagline,
    icon: p.icon,
    accent: p.accent,
    phones: SCREENS[p.slug] ? [SCREENS[p.slug].screens[0], SCREENS[p.slug].screens[2]] : undefined,
    sites: p.slug === 'skeniraj' ? ['/sites/skeniraj.jpg'] : undefined,
  });
}
