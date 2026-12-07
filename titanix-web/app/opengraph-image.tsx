import { OG_SIZE, renderCard } from './_og/render';
import { LIVE_APPS, LIVE_SITES } from '@/lib/work';

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
const count = WORDS[LIVE_APPS] ?? String(LIVE_APPS);
const sites = (WORDS[LIVE_SITES] ?? String(LIVE_SITES)).toLowerCase();

export const alt = `Titanix Studio: ${count.toLowerCase()} apps and ${sites} websites live. Yours is next.`;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OpengraphImage() {
  return renderCard({
    kicker: 'Apps & websites · Est. 2021',
    title: `${count} apps, ${sites} websites live. Yours is next.`,
    subtitle: 'A designer and a developer. We design and build iOS apps and websites, ours and yours.',
  });
}
