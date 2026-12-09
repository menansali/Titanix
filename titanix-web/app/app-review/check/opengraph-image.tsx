import { OG_SIZE, renderCard } from '../../_og/render';

export const alt = 'Free App Store rejection-risk check by Titanix Studio';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderCard({
    kicker: 'Free check · App Review',
    title: 'Will my app get rejected?',
    subtitle: 'A few questions, the guidelines that apply, and how to fix each one. Nothing is sent.',
  });
}
