/**
 * Raw in-app screens (and an optional screen recording) per case study,
 * shown inside the drawn iPhone (components/ui/IPhone.tsx). These are plain
 * UI captures under /public/screens/<slug>/, not the App Store marketing
 * images in `screenshots`, which already have their own frames and headlines.
 * Apps without an entry fall back to their App Store images, shown without
 * a phone.
 */
export interface Screens {
  /** 590px-wide JPEGs; the first is the poster. */
  screens: string[];
  /** Short muted MP4 of the app in use, if there is one. */
  reel?: string;
}

const five = (slug: string) => [1, 2, 3, 4, 5].map((n) => `/screens/${slug}/0${n}.jpg`);

export const SCREENS: Record<string, Screens> = {
  lovly: { screens: five('lovly'), reel: '/screens/lovly/reel.mp4' },
  memopix: { screens: five('memopix'), reel: '/screens/memopix/reel.mp4' },
  'tevekkul-vakti': { screens: five('tevekkul-vakti') },
  aer: { screens: five('aer') },
  tookt: { screens: [1, 2, 3, 4].map((n) => `/screens/tookt/0${n}.jpg`) },
  pawtumi: { screens: [1, 2, 3, 4].map((n) => `/screens/pawtumi/0${n}.jpg`) },
};
