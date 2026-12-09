import { OG_SIZE, renderCard } from '../_og/render';

export const alt = 'How Titanix Studio ships iOS apps through App Review';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderCard({
    kicker: 'Titanix Studio · Ship',
    title: 'How we ship iOS apps',
    subtitle: 'From a stuck or AI-built app to a live, paying product on the App Store.',
    phones: ['/screens/lovly/01.jpg', '/screens/memopix/01.jpg'],
  });
}
