/*
 * Notes: short write-ups from the studio. Plain data, no MDX, rendered by
 * app/notes. Keep them factual: things we built and how they work.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; text: string };

export interface Note {
  slug: string;
  title: string;
  summary: string;
  /** ISO date */
  date: string;
  tags: string[];
  body: Block[];
}

export const NOTES: Note[] = [
  {
    slug: 'ai-built-app-app-store-rejections',
    title: 'You built an app with AI. Here is what App Review will look at.',
    summary:
      'Lovable, Rork, Bolt and Cursor get an app working fast. These are the guidelines those apps run into most at App Review, and what to change before you submit.',
    date: '2026-11-24',
    tags: ['App Review', 'AI', 'iOS'],
    body: [
      {
        type: 'p',
        text: 'AI tools have made the first working version of an app cheap. Getting it through App Review hasn’t got any easier. The reviewer doesn’t care how the app was made, but apps made quickly tend to trip the same few guidelines, so it is worth checking them before you submit rather than after a rejection.',
      },
      { type: 'h2', text: '4.2: it looks like a website' },
      {
        type: 'p',
        text: 'Apple asks for apps that go “beyond a repackaged website”. Web-first builders often produce exactly that: one web view, web-style buttons, no back swipe, nothing a browser couldn’t do. The fix is not to rewrite everything. Rebuild the screens people use most as native screens, and add one thing only an iPhone app can do, such as a widget, notifications people ask for, or offline access.',
      },
      { type: 'h2', text: '5.1.2(i): data sent to an AI service' },
      {
        type: 'p',
        text: 'If the app sends prompts, photos or voice to OpenAI, Anthropic, Google or any other AI provider, Apple now wants that disclosed and explicitly agreed to before it happens. A line in the privacy policy is not enough. Show a short screen before the first request that names the provider, says what is sent, and has an Allow button.',
      },
      { type: 'h2', text: '1.2: AI content without moderation' },
      {
        type: 'p',
        text: 'Guideline 1.2 names AI content creation apps alongside social apps. If people can generate or share content others see, the app needs a filter, a way to report content, a way to block users, and published contact details.',
      },
      { type: 'h2', text: 'The ones every app hits' },
      {
        type: 'list',
        items: [
          'Account deletion inside the app if people can sign up (5.1.1(v)).',
          'Sign in with Apple or another equivalent private login next to Google sign-in (4.8).',
          'Subscriptions through in-app purchase, with the price, period and terms on the paywall (3.1.1 and 3.1.2).',
          'A demo account in the review notes if the app needs a login (2.1).',
          'Screenshots that show the real app in use (2.3.3).',
          'Apps built from the same starter as many others can be flagged as spam (4.3). Make the difference obvious.',
        ],
      },
      { type: 'h2', text: 'Check before you submit' },
      {
        type: 'p',
        text: 'We put these into a free check of twelve yes-or-no questions at titanix.studio/app-review/check. Each answer links to a guide with the causes, the fix and what to tell App Review. If the list comes back long, that is what our App Rescue offer is for.',
      },
    ],
  },
  {
    slug: 'apps-that-live-outside-the-app',
    title: 'Apps that live outside the app',
    summary:
      'Three of our apps do their main job on the Lock Screen, in a widget or in a Live Activity. What that looks like, and what it changes.',
    date: '2026-11-24',
    tags: ['iOS', 'Design', 'WidgetKit'],
    body: [
      {
        type: 'p',
        text: 'Most apps are opened a few times and then forgotten. The ones people keep are often the ones they don’t have to open. So for several of our apps the main question was: what should someone see without tapping anything?',
      },
      { type: 'h2', text: 'Lovly: the drawing lands on their Lock Screen' },
      {
        type: 'p',
        text: 'Lovly is a couples app. You draw on a shared canvas and the drawing turns up in a widget on your partner’s Lock Screen and Home Screen, without them opening the app. The widgets are also what the Lovly+ subscription unlocks, after three free days.',
      },
      { type: 'h2', text: 'Tevekkul: a verse for this part of the day' },
      {
        type: 'p',
        text: 'Tevekkul splits the day into six moments set by local prayer times and shows a Qur’an verse chosen for each one. It is built to be read on the Lock Screen, the Home Screen and in StandBy, so the verse changes with the day while the phone sits on the nightstand.',
      },
      { type: 'h2', text: 'Aer: an alert only when it matters' },
      {
        type: 'p',
        text: 'Aer shows air quality for 35 cities in North Macedonia. Day to day it lives in a Home or Lock Screen widget. For pollution spikes there is a Live Activity, so the reading stays on the Lock Screen while the air is bad.',
      },
      { type: 'h2', text: 'If you are designing for the glance' },
      {
        type: 'list',
        items: [
          'Decide what the widget shows before you design the app’s screens.',
          'Give every surface one job. A widget that tries to be a small app reads as nothing at a glance.',
          'The data has to be ready before the widget asks for it, so plan background refresh and caching early.',
          'If the app lives on the Lock Screen, lead the App Store screenshots with the Lock Screen.',
        ],
      },
    ],
  },
  {
    slug: 'how-the-hero-of-this-site-works',
    title: 'How the hero of this site works',
    summary:
      'The tilted wall of apps and websites on the home page is real work on a 3D plane. Here is how it moves, and why the cheap parts run in CSS and the rest in Motion.',
    date: '2026-12-07',
    tags: ['Motion', 'Design', 'Web'],
    body: [
      {
        type: 'p',
        text: 'This site used to have a WebGL background: first a contour map, then a liquid surface. In December 2026 we replaced it with the work itself. The home page opens on a wall of the apps and websites we built, tipped back in 3D, and the headline sits in front of it.',
      },
      { type: 'h2', text: 'Real work, not decoration' },
      {
        type: 'p',
        text: 'Every tile is a real capture: raw app screens (the same ones the case studies show inside the iPhone) and the home pages of the websites we built. The wall is built from the same data as the rest of the site, so a new site or a new set of screens shows up in the hero without touching it.',
      },
      { type: 'h2', text: 'One plane, five columns' },
      {
        type: 'p',
        text: 'The wall is five columns on one plane, rotated back about 48 degrees and turned about -24 degrees inside a perspective of 1800px. Columns alternate between site captures and phone screens, so neighbours never repeat the same kind of tile.',
      },
      { type: 'h2', text: 'The drift runs in CSS' },
      {
        type: 'p',
        text: 'Each column holds its tiles twice and slides up by exactly half its height, then starts over, so the loop has no seam. Every other column runs in reverse, and each one takes a different time (70 seconds and up), so the wall never lines up. It is a plain CSS animation on transform, which the browser runs off the main thread. An IntersectionObserver pauses it as soon as the hero leaves the screen.',
      },
      { type: 'h2', text: 'The lean and the scroll run in Motion' },
      {
        type: 'p',
        text: 'Two things react to you, and those use Motion. The plane leans a few degrees toward the cursor through a soft spring, so it follows the hand without snapping to it. As you scroll, the plane flattens (from 48 to 18 degrees), straightens, lifts and comes forward, tied to the scroll position through a spring so a fast flick still reads as one smooth move.',
      },
      { type: 'h2', text: 'The headline comes first' },
      {
        type: 'p',
        text: 'The headline is the largest thing on the page, so it is what browsers time as the first meaningful paint. It animates in with CSS alone and does not wait for JavaScript. The wall fades in behind it a moment later.',
      },
      { type: 'h2', text: 'Keeping it calm' },
      {
        type: 'list',
        items: [
          'With reduced motion on, the plane stays still at its resting angle: no drift, no lean, no scroll movement.',
          'On touch screens there is no cursor lean, and on phones the wall becomes a band above the headline instead of sitting behind it.',
          'A mask fades the wall out toward the text, so the headline always reads.',
          'Only the first copy of each tile loads eagerly; the duplicates for the loop load lazily.',
        ],
      },
    ],
  },
];

export const getNote = (slug: string) => NOTES.find((n) => n.slug === slug);
