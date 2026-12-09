import { OG_SIZE, renderCard } from '../_og/render';

export const alt = 'Hardware + app by Titanix Studio: firmware, radio and the iOS app';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderCard({
    kicker: 'Titanix Studio · Hardware',
    title: 'Hardware + app',
    subtitle: 'Firmware, radio, data and the iOS app, from one team.',
    phones: ['/screens/aer/01.jpg'],
  });
}
