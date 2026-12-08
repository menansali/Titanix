export interface Pillar {
  id: string;
  title: string;
  description: string;
  stack: string[];
  /** Case-study slugs (or lab project titles) that show this discipline. */
  examples: string[];
}

export interface CaseStudy {
  /** One-line hook shown under the title on the case-study page. */
  tagline: string;
  /** The problem the product solves, in the user's terms. */
  problem: string;
  /** What we built — concrete features and engineering decisions. */
  built: string[];
  /** Short facts shown as a strip (platform, languages, model…). */
  facts: Stat[];
}

export interface Project {
  id: number;
  /** URL segment for /work/[slug]. Only projects with a case study get a page. */
  slug: string;
  title: string;
  category: string;
  year?: string;
  status: 'Shipped' | 'In Development' | 'Lab';
  description: string;
  tech: string[];
  /** Local app-icon path under /public/apps. Falls back to a monogram tile. */
  icon?: string;
  /** App Store / product URL. */
  url?: string;
  /** Cover image under /public/work (4:5, from the Instagram kit). */
  cover?: string;
  /** The app's own colour (from its icon). Tints its work card on the home page. */
  accent?: string;
  /** App Store screenshots (mzstatic CDN). */
  screenshots?: string[];
  /** Muted screen recording (MP4 under /public/work), played in the case-study phone. */
  video?: string;
  caseStudy?: CaseStudy;
}

export interface Stat {
  value: string;
  label: string;
}

// The three disciplines.
export const PILLARS: Pillar[] = [
  {
    id: 'ios',
    title: 'iOS apps',
    description:
      'Native apps in Swift and SwiftUI, including widgets, Live Activities and subscriptions, taken all the way through App Store review.',
    stack: ['Swift', 'SwiftUI', 'WidgetKit', 'StoreKit 2', 'RevenueCat'],
    examples: ['lovly', 'memopix', 'tevekkul-vakti', 'aer', 'pet-portraits'],
  },
  {
    id: 'saas',
    title: 'SaaS platforms',
    description:
      'Web products with accounts, billing, multi-tenant dashboards and APIs, deployed and running in production.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'tRPC', 'Stripe'],
    examples: ['skeniraj'],
  },
  {
    id: 'iot',
    title: 'Hardware + app',
    description:
      'Firmware, sensors and long-range radio on one side, the iOS app and the data pipeline on the other, built by the same two people.',
    stack: ['C++', 'Arduino', 'Raspberry Pi', 'LoRa', 'FastAPI'],
    examples: ['env-monitor', 'edge-lora', 'aer'],
  },
];

const shot = (path: string) => `https://is1-ssl.mzstatic.com/image/thumb/${path}/645x1398bb.jpg`;

export const PROJECTS: Project[] = [
  // ── Shipped ────────────────────────────────────────────────
  // Names, categories and copy mirror the live App Store listings.
  {
    id: 1,
    slug: 'lovly',
    accent: '#FF5C8A',
    title: 'Lovly',
    category: 'iOS · Lifestyle · Social',
    year: '2026',
    status: 'Shipped',
    icon: '/apps/lovly.png',
    cover: '/work/lovly.jpg',
    url: 'https://apps.apple.com/app/id6760272304',
    description:
      'A couples app that lives on the Lock Screen: draw on one shared canvas and it turns up on your partner\'s Lock Screen. Plus moods, mini love notes, a days-together counter and shared memories, with no feed, no streaks and no ads.',
    tech: ['SwiftUI', 'WidgetKit', 'Live Activities', 'Firebase', 'RevenueCat'],
    screenshots: [
      shot('PurpleSource211/v4/f1/31/ec/f131ec76-9fa7-abe7-f1f5-a6ed6c62c573/01.png'),
      shot('PurpleSource211/v4/0d/83/a4/0d83a4a6-0af3-ffe4-2a93-6232da3b6ca8/02.png'),
      shot('PurpleSource221/v4/6d/32/a9/6d32a932-3ae2-a437-df82-84088ddafe74/03.png'),
      shot('PurpleSource221/v4/d8/50/06/d85006fc-7073-278f-eedc-81b6b33fc10f/04.png'),
      shot('PurpleSource211/v4/c7/58/7d/c7587d14-7c26-5176-c97d-019a814fcca7/05.png'),
      shot('PurpleSource221/v4/98/50/22/98502249-e9a3-e7e2-cc2f-b0ed4a30f682/06.png'),
      shot('PurpleSource211/v4/6d/75/65/6d7565bb-75cb-e088-736e-71840471f76b/07.png'),
    ],
    caseStudy: {
      tagline: 'Draw here. It lands on their Lock Screen.',
      problem:
        'Couple apps tend to become one more feed — streaks to protect, guilt notifications at night, upsells that hold your history hostage. Lovly set out to be the opposite: small daily signals that say "I\'m thinking of you", one glance away on the Lock Screen.',
      built: [
        'One shared canvas both partners draw on, synced to Home and Lock Screen widgets so a drawing shows up on the other phone without opening the app.',
        'Pairing by QR code when you\'re together, or an invite link that previews your first drawing. Your first drawing waits, sealed, until they open it.',
        'A daily doodle prompt for two: yours stays sealed until your partner draws theirs.',
        'Their city and their time: your partner\'s local time and sky, so you know when they\'re asleep.',
        'Every stroke saved as you go, and every drawing saved on its own, so closing the app mid-drawing loses nothing.',
        'On Sundays, a card gathers the week\'s drawings from both partners, ready to share.',
        'One-tap moods with a moment when both moods match, plus "thinking of you" pings.',
        'Mini love notes, a days-together counter, date countdowns, birthday cards you draw, shared memories on a tree that grows with each one, and a bucket list.',
        'No ads, no streaks, no reset — missing a week breaks nothing.',
        'Lovly+ via RevenueCat, with a 3-day free trial: the Lock Screen and Home Screen widgets, the whole canvas history, secret messages hidden on the canvas, a shared calendar and themes. One subscription covers both partners.',
        'Larger text support and VoiceOver labels throughout.',
      ],
      facts: [
        { value: 'iOS 17+', label: 'Platform' },
        { value: '12', label: 'Languages' },
        { value: 'Widgets', label: 'Home & Lock Screen' },
        { value: 'Freemium', label: 'Model' },
      ],
    },
  },
  {
    id: 2,
    slug: 'memopix',
    accent: '#D9A441',
    title: 'Memopix',
    category: 'iOS · Photo & Video',
    year: '2026',
    status: 'Shipped',
    icon: '/apps/memopix.png',
    cover: '/work/memopix.jpg',
    url: 'https://apps.apple.com/app/id6789686385',
    description:
      'Turns 20–60 photos into one shaped keepsake — a heart of wedding photos, a name or a year built from family moments — across 34 templates, with print-ready PNG, JPEG and PDF export.',
    tech: ['Swift 6', 'SwiftUI', 'Vision', 'PDFKit', 'StoreKit 2'],
    screenshots: [
      shot('PurpleSource221/v4/82/0d/0c/820d0cb1-01b8-ef53-3306-a62fb6d69f45/1-keepsake.png'),
      shot('PurpleSource221/v4/ea/04/fb/ea04fb16-2f48-236d-97fd-7f9ed70f1183/2-name.png'),
      shot('PurpleSource221/v4/42/35/51/423551dc-63c1-b247-033e-216aee1e97da/3-number.png'),
      shot('PurpleSource221/v4/5b/e3/b1/5be3b1f0-7e00-126b-0460-38c9733e557b/4-styles.png'),
      shot('PurpleSource211/v4/11/8e/24/118e246a-722c-b043-80f8-d6ab392c07ac/5-wall.png'),
      shot('PurpleSource211/v4/1a/a5/98/1aa598fc-578c-cd60-2f11-93bb97f149e4/6-occasions.png'),
    ],
    caseStudy: {
      tagline: 'Your favourite photos, shaped into something you can keep.',
      problem:
        'Shape collages — a heart of wedding photos, an "18" made of eighteen years of birthdays — are a popular gift, but making one by hand means hours of cropping and arranging. Memopix does it in minutes, entirely on the phone.',
      built: [
        '34 designer templates (hearts, stars, paw prints, crowns…) plus any word, name, number or year rendered out of photos.',
        'Smart curation with Apple Vision: scores every photo, drops duplicates and screenshots, and keeps faces framed inside each tile.',
        'A real editor — tap any tile to swap a photo, shuffle the layout, add text, switch between styles like Gold, Film and Polaroid.',
        'Print-ready PNG, JPEG and PDF export via PDFKit, with 4K watermark-free output in Pro.',
        'The reveal, photos flying into the shape, shared as a video in one tap, and a preview of the keepsake framed on a wall before printing.',
        'Dates, a calendar of the people you love, with reminders 10 days before a birthday or anniversary (time to print) and the day before; family can add their own photos to a finished keepsake.',
        'Fully on-device: photos never leave the iPhone.',
        'One-time Pro purchase with StoreKit 2, no subscription, or unlock a single keepsake without the mark right from the reveal.',
      ],
      facts: [
        { value: 'iOS 18+', label: 'Platform' },
        { value: '8', label: 'Languages' },
        { value: '34', label: 'Templates' },
        { value: 'On-device', label: 'Processing' },
      ],
    },
  },
  {
    id: 3,
    slug: 'tevekkul-vakti',
    accent: '#9480D8',
    title: 'Tevekkul: Daily Ayah',
    category: 'iOS · Lifestyle · Reference',
    year: '2026',
    status: 'Shipped',
    icon: '/apps/tevekkul.png',
    url: 'https://apps.apple.com/app/id6757791803',
    description:
      'The right ayah at the right moment: the day becomes six moments set by local prayer times, each with a verse of the Qur\'an chosen for that hour, on the Lock Screen, Home Screen and in StandBy. Also the whole Qur\'an with a reading plan, prayer times, Qibla, tasbih and an honest missed-prayer calculator.',
    tech: ['SwiftUI', 'WidgetKit', 'iCloud', 'Firebase'],
    screenshots: [
      shot('PurpleSource211/v4/4b/f6/29/4bf6299b-2577-ae12-eaa6-42c669543e3e/01_fajr_lock.png'),
      shot('PurpleSource211/v4/cd/81/87/cd8187af-46c9-e672-9cdd-7fa5a4a8b035/02_pinned_ayah.png'),
      shot('PurpleSource211/v4/3b/38/dc/3b38dcc6-fdf2-ca1e-3595-1b1d1a6db99d/03_quran_hatim.png'),
      shot('PurpleSource221/v4/e4/70/fc/e470fc48-b654-7bc4-37bf-b629c10c4332/04_feelings.png'),
      shot('PurpleSource211/v4/9d/39/53/9d395352-ed98-e781-59f8-3dc6c30211a1/05_ayah_and_good_words.png'),
      shot('PurpleSource221/v4/e2/1a/fb/e21afb24-bc17-93c1-111c-da424933ced3/06_tools.png'),
    ],
    caseStudy: {
      tagline: 'The right ayah at the right moment.',
      problem:
        'A Muslim\'s day is already shaped by prayer, but a single "verse of the day" reads the same at dawn as at midnight. Tevekkul follows the shape of the day: hope at dawn, trust as you head out, patience in the afternoon, letting go before sleep. It started as Qaza Qada, a missed-prayer app, was rebuilt around this idea as Tevekkul Vakti, and is now simply Tevekkul.',
      built: [
        'The day split into six moments (Fajr, morning, Dhuhr, Asr, Maghrib, Isha) that start and end with local prayer times, each with a verse chosen for that hour.',
        'A sky that changes colour with the moment, across the whole app.',
        'Lock Screen, Home Screen and StandBy widgets that switch to the next ayah on their own, and notifications that carry the verse itself in Arabic with its meaning.',
        'Recitation for every ayah, Surah Al-Kahf on Fridays, and a feelings picker (worried, grieving, grateful…) that leans the day\'s verses toward how you are.',
        'The whole Qur\'an: all 114 surahs with meaning, recitation and search, a mini player with a sleep timer, and a Hatim plan to read it through at your own pace.',
        'Pin an ayah to the widget and choose its text and sky, a Listen button on the medium widget, and Control Center buttons on iOS 18.',
        'Arabic in Uthmani script with translations in English, Turkish, Indonesian and Albanian, plus prayer times (Standard or Hanafi Asr, city without sharing location), Qibla, Hijri calendar and tasbih.',
        'The missed-prayer calculator from Qaza Qada kept free and unlimited, with a guided Return Plan in Premium (once for life, or monthly with 7 days free).',
        'No ads, no account; logs stay on the device and in the user\'s own iCloud.',
      ],
      facts: [
        { value: 'iOS 17+', label: 'Platform' },
        { value: '5', label: 'Languages' },
        { value: '6', label: 'Moments a day' },
        { value: 'Freemium', label: 'Model' },
      ],
    },
  },
  {
    id: 4,
    slug: 'aer',
    accent: '#22B5A3',
    title: 'Aer',
    category: 'iOS · Weather · Health',
    year: '2026',
    status: 'Shipped',
    icon: '/apps/aer.png',
    cover: '/work/aer.jpg',
    url: 'https://apps.apple.com/app/id6790945433',
    description:
      'Live air quality for 35 cities across North Macedonia with a 7-day AQI forecast from the Copernicus (CAMS) model — plain-language health guidance, maps, alerts, widgets, and a Live Activity for pollution spikes.',
    tech: ['SwiftUI', 'WidgetKit', 'FastAPI', 'PostgreSQL', 'scikit-learn'],
    screenshots: [
      shot('PurpleSource221/v4/31/ab/2a/31ab2a2e-c371-0357-fd81-3a7b46152869/0_dashboard.png'),
      shot('PurpleSource221/v4/db/d4/c1/dbd4c12e-cf41-d800-27e2-7bf0c4f62376/1_forecast.png'),
      shot('PurpleSource221/v4/67/6c/3d/676c3d54-aff3-98cb-b3b7-2877a014738c/2_map.png'),
      shot('PurpleSource221/v4/04/df/08/04df0821-cb1a-be19-a96e-c0e6c7cf0010/3_city-detail.png'),
      shot('PurpleSource221/v4/c5/65/c4/c565c4bc-7d30-c12b-877d-af3a89ad5c9e/4_cities.png'),
      shot('PurpleSource221/v4/6a/d6/24/6ad624f1-5dd5-07e9-940b-ddd8f6bf4614/5_alerts.png'),
      shot('PurpleSource221/v4/a8/52/d7/a852d7ed-ea83-10c0-a92a-0a3ed5eb2a09/6_learn.png'),
    ],
    caseStudy: {
      tagline: 'The air in North Macedonia, easy to understand and act on.',
      problem:
        'Winter air pollution in North Macedonia is among the worst in Europe, but raw pollutant numbers don\'t tell a parent whether to do the school run on foot. Aer turns modelled air-quality data into a plain verdict and a forecast people can plan around.',
      built: [
        'Live European AQI and PM2.5, PM10, NO₂ and O₃ for 35 cities, nearest city picked from location.',
        'A 7-day AQI forecast from the Copernicus (CAMS) atmospheric model, served through a FastAPI + PostgreSQL backend.',
        'Health guidance tailored to a profile — general, respiratory-sensitive or active — with a "what to do now" layer.',
        'Colour-coded map, city comparison, saved cities and AQI alerts.',
        'Home and Lock Screen widgets plus a Live Activity for pollution spikes.',
        'Honest by design: modelled values are labelled as estimates, and the last readings stay available offline.',
      ],
      facts: [
        { value: 'iOS 26.5+', label: 'Platform' },
        { value: '35', label: 'Cities' },
        { value: 'EN · MK · SQ', label: 'Languages' },
        { value: 'Free', label: 'No ads, no tracking' },
      ],
    },
  },
  {
    id: 5,
    slug: 'pet-portraits',
    accent: '#FF8A3D',
    title: 'Pet Portraits',
    category: 'iOS · AI',
    year: '2026',
    status: 'Shipped',
    icon: '/apps/petportraits.png',
    cover: '/work/petportraits.jpg',
    url: 'https://apps.apple.com/app/id6793742748',
    description:
      'One photo of a dog or cat becomes a gallery-grade AI portrait in seconds — 15+ styles from Renaissance oils to vintage noir — then animates into a shareable Living Portrait or a moving wallpaper.',
    tech: ['SwiftUI', 'StoreKit 2', 'Gemini Image', 'Vercel Functions'],
    screenshots: [
      shot('PurpleSource221/v4/1d/a5/e0/1da5e03c-d593-a8e7-251f-09e666c2068e/en-US_APP_IPHONE_67_1.jpg'),
      shot('PurpleSource211/v4/2b/41/c5/2b41c58c-ded7-c6fd-1112-555ec78ac071/iphone2.png'),
      shot('PurpleSource211/v4/85/b2/88/85b28849-2b38-eefd-5945-db5c28708e90/iphone3.png'),
      shot('PurpleSource211/v4/af/13/64/af13640c-9e27-383d-a8b4-524326a1af10/iphone4.png'),
      shot('PurpleSource211/v4/44/ac/d6/44acd64f-e2c3-6d98-049e-8128c47142d8/en-US_APP_IPHONE_67_5.jpg'),
    ],
    caseStudy: {
      tagline: 'Their face, exactly recognisable — in any style.',
      problem:
        'Generic AI image tools lose what makes a pet theirs: the markings, the ears, the expression. Pet Portraits is built around keeping the animal recognisable while restyling everything else.',
      built: [
        '15+ styles — Renaissance oils, Astronaut, Anime, Vintage Noir — with new styles added weekly.',
        'Living Portraits: any piece animates into a short shareable clip or a moving wallpaper.',
        'The Yearbook: one photo becomes a whole grid of styles.',
        'A gentle Memorial Collection for companions who have passed.',
        'Image generation runs server-side on Vercel Functions; uploaded photos are processed, never stored or used for training.',
        'First portrait free, no account; PRO subscription via StoreKit 2.',
      ],
      facts: [
        { value: 'iOS 17+', label: 'Platform' },
        { value: '15+', label: 'Styles' },
        { value: 'Server', label: 'Vercel Functions' },
        { value: 'Subscription', label: 'Model' },
      ],
    },
  },
  {
    id: 6,
    slug: 'skeniraj',
    title: 'skeniraj.mk',
    category: 'SaaS · Hospitality',
    year: '2026',
    status: 'Shipped',
    icon: '/apps/skeniraj.png',
    cover: '/work/skeniraj.jpg',
    url: 'https://skeniraj.mk',
    description:
      'A QR-menu platform for restaurants, bars, cafés, hotels, and food trucks — build a menu once, share it via a scannable code, and manage it all from a multi-tenant dashboard with billing.',
    tech: ['Next.js', 'tRPC', 'Drizzle', 'PostgreSQL', 'Stripe'],
    caseStudy: {
      tagline: 'A QR menu in minutes — no app, no reprinting.',
      problem:
        'Printed menus go stale the moment a price changes, and most QR-menu tools are built for other markets. skeniraj.mk gives Macedonian venues a menu they build once and update anytime, which guests open straight from a scan.',
      built: [
        'A menu builder for restaurants, bars, cafés, hotels and food trucks.',
        'A scannable QR code per venue; guests browse on their phone with no app install.',
        'Multi-tenant dashboard so each venue manages its own menus.',
        'Subscription billing with Stripe.',
        'Type-safe stack end to end: Next.js, tRPC and Drizzle on PostgreSQL.',
      ],
      facts: [
        { value: 'Web', label: 'Platform' },
        { value: 'Multi-tenant', label: 'Architecture' },
        { value: 'Stripe', label: 'Billing' },
        { value: 'MK', label: 'Market' },
      ],
    },
  },

  // ── IoT lab ────────────────────────────────────────────────
  // Hardware work from the studio's early years — no public listing.
  {
    id: 7,
    slug: 'env-monitor',
    title: 'Env Monitor Pro',
    category: 'IoT · Air quality',
    status: 'Lab',
    description:
      'Automated indoor/outdoor environmental monitoring collecting PM1, PM2.5, PM10 and humidity from an OPC-N3 particle sensor on a Raspberry Pi, visualised in live Grafana dashboards.',
    tech: ['Raspberry Pi 4', 'Python', 'Bash', 'OPC-N3', 'Grafana'],
  },
  {
    id: 8,
    slug: 'edge-lora',
    title: 'Edge LoRa Network',
    category: 'IoT · Embedded',
    status: 'Lab',
    description:
      'A long-range sensor network on LilyGO T-Beam and Arduino Nano 33 BLE nodes, tuned for low power with custom sleep cycles and a lean radio protocol.',
    tech: ['C++', 'Arduino', 'LilyGO T-Beam', 'LoRa', 'Nano 33 BLE'],
  },
];

/**
 * Websites and web apps we built (beyond skeniraj, which is a full project
 * above). `shot` is a 1280px capture of the live home page under
 * /public/sites/. A site without `url` is offline: it shows on the wall and
 * in the index but links nowhere. Copy comes from each site's own text.
 */
export interface Site {
  slug: string;
  name: string;
  url?: string;
  category: string;
  blurb: string;
  tech: string[];
  shot: string;
}

export const SITES: Site[] = [
  {
    slug: 'sade',
    name: 'Säde Kodukoristus',
    url: 'https://sadekodukoristus.ee',
    category: 'Website · Home cleaning',
    blurb: 'Home cleaning in Estonia with a price calculator, online booking and an admin for texts and prices, in Estonian, English and Russian.',
    tech: ['Next.js', 'Neon Postgres'],
    shot: '/sites/sade.jpg',
  },
  {
    slug: 'rafi',
    name: 'Rafi Company',
    url: 'https://raficompany.vercel.app',
    category: 'Website · Wheels & tyres',
    blurb: 'Alloy wheels and tyres in Tetovo: search by tyre size or car, see the wheels on the car, book fitting online.',
    tech: ['Next.js'],
    shot: '/sites/rafi.jpg',
  },
  {
    slug: 'zaharieski',
    name: 'Zaharieski Consulting',
    url: 'https://zaharieski-consulting.vercel.app',
    category: 'Website · Consultancy',
    blurb: 'A consultancy next to the court in Tetovo: valuations, expert reports, mediation and EU fund applications.',
    tech: ['Astro'],
    shot: '/sites/zaharieski.jpg',
  },
  {
    slug: 'nuos-chairs',
    name: 'Nuos Chairs',
    category: 'Website · Event furniture',
    blurb: 'A catalogue of chairs and tables for weddings and events, with a page for every model.',
    tech: ['HTML', 'CSS', 'PHP'],
    shot: '/sites/nuos.jpg',
  },
];

/**
 * The designer, shown next to the founder in the Studio section once a name
 * and photo (under /public/team/) are set. Nothing renders while it is null.
 */
export const DESIGNER: { name: string; role: string; photo: string; linkedin?: string } | null = null;

export const FOUNDER = {
  name: 'Menan Sali',
  role: 'Co-founder',
  photo: '/team/menan.jpg',
  linkedin: 'https://www.linkedin.com/in/menansali/',
  github: 'https://github.com/menansali',
};

export interface LogEntry {
  /** ISO date (YYYY-MM-DD). */
  date: string;
  project: string;
  /** Case-study slug, when there is one. */
  slug?: string;
  url?: string;
  title: string;
  note: string;
}

// Real releases, newest first — dates and notes from the App Store / GitHub.
export const LAB_LOG: LogEntry[] = [
  { date: '2026-12-06', project: 'Tevekkul', slug: 'tevekkul-vakti', title: 'v2.3.0', note: 'A new name, Tevekkul. The whole Qur\'an with meaning, recitation and search, a Hatim plan to read it through, and a mini player with a sleep timer.' },
  { date: '2026-12-03', project: 'Lovly', slug: 'lovly', title: 'v1.1.10', note: 'Lovly+ starts with 3 free days, new first steps (how long you\'ve been together, their time zone), and your first drawing waits, sealed, until they open it.' },
  { date: '2026-11-10', project: 'Memopix', slug: 'memopix', title: 'v1.7', note: 'Dates: everyone\'s day in one place, with a reminder in time to make their keepsake. Unlock a single keepsake right from the reveal.' },
  { date: '2026-10-24', project: 'Tevekkul Vakti', slug: 'tevekkul-vakti', title: 'v2.0.1', note: 'Prayer times with Standard or Hanafi Asr, Surah Al-Kahf on Fridays, private notes on saved ayahs, and the whole app under one changing sky.' },
  { date: '2026-10-23', project: 'Lovly', slug: 'lovly', title: 'v1.1.1', note: 'Pair with a QR code, a three-screen start instead of seven, and a Sunday card with the week\'s drawings from both of you.' },
  { date: '2026-10-05', project: 'Memopix', slug: 'memopix', title: 'v1.5.1', note: 'Share the reveal as a video, preview the keepsake on a wall, and get reminded 10 days before their day.' },
  { date: '2026-09-19', project: 'Lovly', slug: 'lovly', title: 'v1.0.7', note: 'Drawings now lift off the canvas and land on your partner\'s Lock Screen. Onboarding redrawn by hand.' },
  { date: '2026-09-18', project: 'Memopix', slug: 'memopix', title: 'v1.5', note: 'Six new templates, including Family Tree, In Loving Memory and Halloween. Invite links fixed.' },
  { date: '2026-09-01', project: 'Pet Portraits', slug: 'pet-portraits', title: 'v1.0.3', note: 'Now runs on iOS 17 and later, so it reaches many more iPhones.' },
  { date: '2026-08-14', project: 'Aer', slug: 'aer', title: 'Launch', note: 'Live air quality and a 7-day forecast for 35 cities across North Macedonia.' },
  { date: '2026-08-11', project: 'Qaza Qada', slug: 'tevekkul-vakti', title: 'v1.5.0', note: 'Rebuilt around the missed-prayer estimate, with exempt days subtracted and a make-up plan.' },
  { date: '2026-08-06', project: 'Lovly', slug: 'lovly', title: 'Launch', note: 'A couples app that lives on the Lock Screen.' },
  { date: '2026-07-27', project: 'Pet Portraits', slug: 'pet-portraits', title: 'Launch', note: 'One photo of a pet becomes a portrait in 15+ styles.' },
  { date: '2026-07-20', project: 'Memopix', slug: 'memopix', title: 'Launch', note: 'Shape photo collages, printed as PNG, JPEG or PDF.' },
];

export interface ShipStep {
  title: string;
  text: string;
  /** What the client has in hand at the end of the step. */
  output: string;
}

// The launch process every app goes through (/ship). Each step is a gate:
// the next one doesn't start until this one is done.
export const SHIP_STEPS: ShipStep[] = [
  {
    title: 'Check the idea',
    text: 'Before any code: the top apps in the category, what their 1–2★ reviews complain about, and whether people already pay for a fix.',
    output: 'A go / no-go with the reasons written down',
  },
  {
    title: 'Find the one screen',
    text: 'The single screen that shows what the app does in three seconds. It becomes the first screenshot, the demo video and the ad.',
    output: 'A spec for the core screen',
  },
  {
    title: 'Build one feature well',
    text: 'Native Swift and SwiftUI, one core feature, and a TestFlight build on your phone every week.',
    output: 'Weekly builds you can use',
  },
  {
    title: 'Paywall and pricing',
    text: 'StoreKit subscriptions with the price and terms Apple wants shown, restore purchases, and a retention offer only where Apple allows it.',
    output: 'A paywall that passes review',
  },
  {
    title: 'The App Store listing',
    text: 'Keywords, title and subtitle, and screenshots that show the real app, which is what guideline 2.3.3 asks for.',
    output: 'A listing ready to submit',
  },
  {
    title: 'Pre-submission check',
    text: 'Every build is checked against the usual rejection reasons before Apple sees it: privacy manifest, permission texts, subscription disclosures, account deletion, sign-in rules, leaked keys and crashes.',
    output: 'A READY / NOT READY report',
  },
  {
    title: 'Launch and measure',
    text: 'Analytics checked end to end before release, then the numbers read every week: who opens the paywall, who starts a trial, who stays.',
    output: 'A live app and a weekly read-out',
  },
];

export interface Offer {
  id: string;
  title: string;
  time: string;
  summary: string;
  includes: string[];
  /** The promise attached to the offer, if any. */
  promise?: string;
  /** Starting price shown on the tile, e.g. '€1,900'. Leave unset to show none. */
  from?: string;
  /** cal.com URLs open the booking modal; site paths are normal links. */
  cta: { label: string; href: string };
  /** Secondary action. */
  alt?: { label: string; href: string };
}

/**
 * One real rescue, shown under the offers. Leave null until there is a real
 * case with the client's permission; nothing renders while it is null.
 */
export const RESCUE_CASE: {
  /** e.g. 'A habit tracker built with Lovable' */
  app: string;
  /** e.g. 'Rejected under 4.2 (minimum functionality)' */
  before: string;
  /** e.g. 'Approved 9 days later, subscriptions live' */
  after: string;
  /** One or two sentences on what changed. */
  what: string;
} | null = null;

export const OFFERS: Offer[] = [
  {
    id: 'rescue',
    title: 'App Rescue',
    time: 'Fixed scope',
    summary: 'You built it with Lovable, Rork, Bolt, Cursor or a freelancer, and now it is stuck: rejected, crashing, or not quite an app yet. We take what you have to approved and earning, without starting over unless we have to.',
    includes: [
      'A read of the code and the rejection before we quote',
      'Native screens where App Review sees a wrapped website',
      'StoreKit subscriptions, paywall and restore purchases',
      'Privacy, AI data disclosure and account deletion done properly',
      'Listing, submission and the replies to App Review',
    ],
    cta: { label: 'Rescue my app', href: '/ship#rescue-form' },
    alt: { label: 'Free risk check', href: '/app-review/check' },
  },
  {
    id: 'audit',
    title: 'App Launch Audit',
    time: '48 hours',
    summary: 'Your app, built or nearly built, put through our pre-submission check and launch review. You get a READY / NOT READY report with the exact fix for every problem.',
    includes: [
      'App Review risks: privacy, permissions, subscriptions, sign-in, account deletion',
      'Paywall and pricing against Apple’s rules',
      'App Store listing: keywords, screenshots, first impression',
      'Leaked keys, crash risks and missing analytics',
    ],
    cta: { label: 'Order the audit', href: '/ship#order' },
    alt: { label: 'Book 15 min', href: 'https://cal.com/titanix/15min' },
  },
  {
    id: 'launch',
    title: 'Idea to App Store',
    time: 'Fixed scope',
    summary: 'We take your idea through our whole launch process and ship it: a native iOS app with its paywall, listing and analytics, live on the App Store.',
    includes: [
      'Idea check before we write code',
      'Native Swift / SwiftUI app, weekly TestFlight builds',
      'Subscriptions, App Store listing and analytics',
      'Submission and launch',
    ],
    promise: 'Approved, or we fix it free. If App Review rejects the app we built, we fix and resubmit at no extra cost until it’s live.',
    cta: { label: 'Talk it through', href: 'https://cal.com/titanix/30min' },
  },
];

export const CONTACT = {
  email: 'hello@titanix.studio',
  whatsapp: '+372 5395 1655',
  whatsappUrl: 'https://wa.me/37253951655',
  instagram: '@titanix.studio',
  instagramUrl: 'https://instagram.com/titanix.studio',
  linkedinUrl: 'https://www.linkedin.com/in/menansali/',
  githubUrl: 'https://github.com/menansali',
  /** Cal.com intro-call slots. An empty list hides the "Book a call" card. */
  booking: [
    { label: '15 min', note: 'Quick intro', url: 'https://cal.com/titanix/15min' },
    { label: '30 min', note: 'Talk through your project', url: 'https://cal.com/titanix/30min' },
  ],
  bookingProfile: 'https://cal.com/titanix',
  /** Where the studio works from, for the footer clock. */
  city: 'Skopje',
  timeZone: 'Europe/Skopje',
};
