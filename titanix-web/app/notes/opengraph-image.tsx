import { OG_SIZE, renderCard } from '../_og/render';

export const alt = 'Notes from Titanix Studio';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderCard({
    kicker: 'Titanix Studio · Notes',
    title: 'Notes',
    subtitle: 'Write-ups on shipping iOS apps, App Review and the things we build.',
  });
}
