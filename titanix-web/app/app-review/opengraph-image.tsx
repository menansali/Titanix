import { OG_SIZE, renderCard } from '../_og/render';

export const alt = 'App Store rejection guides by Titanix Studio';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderCard({
    kicker: 'App Review guides',
    title: 'App Store rejections, and how to fix them',
    subtitle: 'In plain English, with a free rejection-risk check.',
  });
}
