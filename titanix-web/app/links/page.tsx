import type { Metadata } from 'next';
import Image from 'next/image';
import { CalendarDays, Github, Instagram, LayoutGrid, LifeBuoy, Linkedin, Mail, MessageCircle, NotebookPen } from 'lucide-react';
import { LogoMark } from '@/components/Logo';
import Clock from '@/components/links/Clock';
import MacDesktop from '@/components/links/MacDesktop';
import { CONTACT, PROJECTS, SITES } from '@/lib/data';
import { SITE_URL } from '@/lib/site';

/**
 * The link-in-bio hub, served at the front of titanix.dev (see middleware.ts)
 * for social profiles: a phone home screen whose apps are our real App Store
 * apps, and whose other icons are the ways to reach us; on a computer, a Mac
 * desktop (components/links/MacDesktop.tsx). Not indexed; the
 * site itself lives on titanix.studio.
 */
export const metadata: Metadata = {
  title: { absolute: 'Titanix Studio · Links' },
  description: 'Apps and websites, built by two people. Our apps, the studio site, and how to reach us.',
  robots: { index: false, follow: true },
  // No canonical: Google advises against pairing it with noindex. Empty alternates drops the layout's.
  alternates: {},
  openGraph: {
    type: 'website',
    siteName: 'Titanix Studio',
    url: 'https://www.titanix.dev/',
    title: 'Titanix Studio',
    description: 'Apps and websites, built by two people. Our apps, the websites we built, and how to reach us.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Titanix Studio',
    description: 'Apps and websites, built by two people. Our apps, the websites we built, and how to reach us.',
  },
};

type Tile = { label: string; href: string; icon: React.ReactNode; bg?: string };

const glyph = 'h-[46%] w-[46%]';

export default function LinksPage() {
  const apps: Tile[] = PROJECTS.filter((p) => p.icon && p.url?.includes('apps.apple.com')).map((p) => ({
    label: p.title.split(':')[0],
    href: p.url!,
    icon: <Image src={p.icon!} alt="" fill sizes="64px" className="object-cover" />,
  }));

  const reach: Tile[] = [
    { label: 'Work', href: `${SITE_URL}/#work`, icon: <LayoutGrid className={glyph} strokeWidth={1.8} />, bg: 'bg-[#F2F2EF] text-[#0E0E0D]' },
    { label: 'Book a call', href: CONTACT.bookingProfile, icon: <CalendarDays className={glyph} strokeWidth={1.8} />, bg: 'bg-white text-[#E5484D]' },
    { label: 'Instagram', href: CONTACT.instagramUrl, icon: <Instagram className={glyph} strokeWidth={1.8} />, bg: 'bg-[#1d1d1b] text-white' },
    { label: 'LinkedIn', href: CONTACT.linkedinUrl, icon: <Linkedin className={glyph} strokeWidth={1.8} />, bg: 'bg-[#0A66C2] text-white' },
    { label: 'GitHub', href: CONTACT.githubUrl, icon: <Github className={glyph} strokeWidth={1.8} />, bg: 'bg-[#24292F] text-white' },
    { label: 'App Rescue', href: `${SITE_URL}/ship#rescue`, icon: <LifeBuoy className={glyph} strokeWidth={1.8} />, bg: 'bg-[#FF9F0A] text-white' },
    { label: 'Notes', href: `${SITE_URL}/notes`, icon: <NotebookPen className={glyph} strokeWidth={1.8} />, bg: 'bg-[#FFD60A] text-[#3a2f00]' },
  ];

  const dock: Tile[] = [
    { label: 'Website', href: SITE_URL, icon: <LogoMark size={30} />, bg: 'bg-[#F2F2EF] text-[#0E0E0D]' },
    { label: 'WhatsApp', href: CONTACT.whatsappUrl, icon: <MessageCircle className={glyph} strokeWidth={1.8} />, bg: 'bg-[#25D366] text-white' },
    { label: 'Email', href: `mailto:${CONTACT.email}`, icon: <Mail className={glyph} strokeWidth={1.8} />, bg: 'bg-[#1E8CF5] text-white' },
    { label: 'Instagram', href: CONTACT.instagramUrl, icon: <Instagram className={glyph} strokeWidth={1.8} />, bg: 'bg-[#1d1d1b] text-white' },
  ];

  let n = 0;
  const icon = (t: Tile, withLabel = true) => (
    <a
      key={`${t.label}-${n}`}
      href={t.href}
      target={t.href.startsWith('mailto:') ? undefined : '_blank'}
      rel="noopener"
      className="links-pop group flex flex-col items-center gap-1.5 outline-none"
      style={{ animationDelay: `${0.25 + n++ * 0.035}s` }}
    >
      <span
        className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[23%] shadow-[0_1px_2px_rgb(0_0_0/.25)] transition-transform duration-200 group-hover:-translate-y-0.5 group-active:scale-90 group-focus-visible:ring-2 group-focus-visible:ring-white ${t.bg ?? ''}`}
      >
        {t.icon}
      </span>
      {withLabel && <span className="max-w-full truncate text-[11.5px] text-white [text-shadow:0_1px_2px_rgb(0_0_0/.4)]">{t.label}</span>}
    </a>
  );

  const desktopApps = PROJECTS.filter((p) => p.icon && p.url?.includes('apps.apple.com')).map((p) => ({
    slug: p.slug,
    name: p.title.split(':')[0],
    category: p.category.replace(/^iOS · /, ''),
    icon: p.icon!,
    url: p.url!,
  }));
  const desktopSites = SITES.map((s) => ({ name: s.name, category: s.category.replace(/^Website · /, ''), shot: s.shot, url: s.url }));

  return (
    <>
    {/* Computers: a Mac desktop. */}
    <main className="hidden s9:block">
      <MacDesktop
        apps={desktopApps}
        sites={desktopSites}
        links={{
          site: SITE_URL,
          booking: CONTACT.bookingProfile,
          email: CONTACT.email,
          whatsapp: CONTACT.whatsappUrl,
          instagram: CONTACT.instagramUrl,
          linkedin: CONTACT.linkedinUrl,
          github: CONTACT.githubUrl,
          notes: `${SITE_URL}/notes`,
          city: CONTACT.city,
        }}
      />
    </main>
    {/* Phones and tablets: a phone home screen. */}
    <main className="links-wall flex min-h-[100svh] items-center justify-center s6:py-10 s9:hidden">
      {/* On a phone this is the screen; on a desktop it sits in a phone-sized frame. */}
      <div className="relative flex min-h-[100svh] w-full flex-col overflow-hidden px-6 pb-4 text-white s6:min-h-[800px] s6:w-[400px] s6:rounded-[56px] s6:border-[10px] s6:border-[#0E0E0D] s6:shadow-[0_30px_80px_-20px_rgb(0_0_0/.5)] links-screen">
        <div className="flex items-center justify-between px-3 pt-4 text-[14px] font-semibold">
          <Clock variant="status" />
          <span className="text-[12px] font-medium text-white/80">{CONTACT.city}</span>
        </div>

        <a
          href={SITE_URL}
          target="_blank"
          rel="noopener"
          className="links-pop mt-6 block rounded-[26px] bg-white/15 p-5 backdrop-blur-xl transition-transform active:scale-[.98]"
          style={{ animationDelay: '0.1s' }}
        >
          <div className="flex items-start justify-between">
            <div>
              <Clock variant="widget" />
              <span className="mt-1 block text-[12px] text-white/70">Studio time · {CONTACT.city}</span>
            </div>
            <span className="text-white">
              <LogoMark size={34} />
            </span>
          </div>
          <p className="mt-5 font-display text-[21px] font-medium leading-[1.1] tracking-[-0.03em]">
            Apps and websites,
            <br />
            built by two people.
          </p>
          <span className="mt-2 block text-[12px] text-white/70">titanix.studio</span>
        </a>

        <div className="mt-7 grid grid-cols-4 gap-x-[22px] gap-y-4 px-1">{[...apps, ...reach].map((t) => icon(t))}</div>

        <div className="mt-auto pt-6">
          <div className="mb-3 flex justify-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          </div>
          <nav aria-label="Contact" className="grid grid-cols-4 gap-x-[22px] rounded-[30px] bg-white/15 p-3.5 backdrop-blur-xl">
            {dock.map((t) => icon(t, false))}
          </nav>
        </div>
      </div>
    </main>
    </>
  );
}
