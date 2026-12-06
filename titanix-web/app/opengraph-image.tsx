import { OG_SIZE, renderCard } from './_og/render';
import { PROJECTS } from '@/lib/data';

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const n = PROJECTS.filter((p) => p.icon && p.url?.includes('apps.apple.com')).length;
const count = WORDS[n] ?? String(n);

export const alt = `Titanix: ${count.toLowerCase()} apps live on the App Store. Yours is next.`;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OpengraphImage() {
  return renderCard({
    kicker: 'Product studio · Est. 2021',
    title: `${count} apps live. Yours is next.`,
    subtitle: 'A designer and a developer. We ship our own iOS apps, and take yours through App Review.',
  });
}
