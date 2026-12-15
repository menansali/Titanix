'use client';

import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { CalendarDays, Github, Instagram, Linkedin, Mail, MessageCircle, NotebookPen } from 'lucide-react';
import { LogoMark } from '@/components/Logo';
import Clock from '@/components/links/Clock';

export type DesktopApp = { slug: string; name: string; category: string; icon: string; url: string; soon?: boolean };
export type DesktopSite = { name: string; category: string; shot: string; url?: string };
export type DesktopLinks = {
  site: string;
  booking: string;
  email: string;
  whatsapp: string;
  instagram: string;
  linkedin: string;
  github: string;
  notes: string;
  city: string;
};

type WinId = 'apps' | 'websites';
/* Windows open side by side in the space between the widget column and the desktop icons, so nothing is covered on load. */
const LEFT = '348px';
const FREE = '(100vw - 348px - 132px - 20px)';
const APPS_W = `min(500px, calc(${FREE} * 0.47))`;
const SITES_X = `calc(348px + ${APPS_W} + 20px)`;
const SITES_W = `min(560px, calc(${FREE} - ${APPS_W}))`;
const EASE = [0.19, 1, 0.22, 1] as const;

/**
 * titanix.dev on a computer: a Mac desktop. Two folders (our App Store apps,
 * the websites we built) open as windows you can drag by the title bar; the
 * dock holds the site and every way to reach us. Phones get the home screen
 * in app/links/page.tsx instead.
 */
export default function MacDesktop({ apps, sites, links }: { apps: DesktopApp[]; sites: DesktopSite[]; links: DesktopLinks }) {
  const desk = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<WinId[]>(['websites', 'apps']);
  const reduce = useReducedMotion();

  const show = (id: WinId) => setOpen((o) => [...o.filter((w) => w !== id), id]);
  const close = (id: WinId) => setOpen((o) => o.filter((w) => w !== id));
  const z = (id: WinId) => 10 + open.indexOf(id);
  const front = open[open.length - 1];

  return (
    <div className="links-screen relative h-[100svh] min-h-[640px] w-full overflow-hidden text-white">
      {/* Menu bar */}
      <header className="relative z-50 flex h-8 items-center gap-5 bg-black/20 px-4 text-[13px] backdrop-blur-2xl">
        <a href={links.site} className="flex items-center" aria-label="Titanix Studio website">
          <LogoMark size={16} />
        </a>
        <span className="font-semibold">Titanix Studio</span>
        <button type="button" onClick={() => show('apps')} className="text-white/90 hover:text-white">
          Apps
        </button>
        <button type="button" onClick={() => show('websites')} className="text-white/90 hover:text-white">
          Websites
        </button>
        <a href={links.booking} target="_blank" rel="noopener" className="text-white/90 hover:text-white">
          Book a call
        </a>
        <span className="ml-auto text-white/80">{links.city}</span>
        <span className="font-medium">
          <Clock variant="status" />
        </span>
      </header>

      <div ref={desk} className="absolute inset-x-0 bottom-0 top-8">
        {/* Widgets, top left, like the macOS desktop widgets */}
        <div className="absolute left-6 top-6 flex w-[300px] flex-col gap-4">
          <motion.a
            href={links.site}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="block rounded-[22px] bg-white/15 p-5 backdrop-blur-xl transition-colors hover:bg-white/20"
          >
            <div className="flex items-start justify-between">
              <div>
                <Clock variant="widget" />
                <span className="mt-1 block text-[12px] text-white/70">Studio time · {links.city}</span>
              </div>
              <LogoMark size={30} />
            </div>
            <p className="mt-5 font-display text-[22px] font-medium leading-[1.1] tracking-[-0.03em]">
              Apps and websites,
              <br />
              built by two people.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#0E0E0D]">
              See our work on titanix.studio <span aria-hidden="true">↗</span>
            </span>
          </motion.a>
        </div>

        {/* Desktop icons, top right */}
        <div className="absolute right-6 top-6 flex flex-col items-center gap-5">
          <DeskIcon label="Apps" onOpen={() => show('apps')} selected={front === 'apps'}>
            <Folder />
          </DeskIcon>
          <DeskIcon label="Websites" onOpen={() => show('websites')} selected={front === 'websites'}>
            <Folder />
          </DeskIcon>
          <DeskIcon label="Notes" href={links.notes}>
            <span className="flex h-[58px] w-[48px] items-center justify-center rounded-[6px] bg-white text-[#0E0E0D] shadow-[0_2px_6px_rgb(0_0_0/.3)]">
              <NotebookPen className="h-6 w-6" strokeWidth={1.6} />
            </span>
          </DeskIcon>
        </div>

        <AnimatePresence>
          {open.includes('apps') && (
            <Window key="apps" id="apps" title="Apps" subtitle={`${apps.filter((a) => !a.soon).length} on the App Store`} desk={desk} z={z('apps')} start={{ x: LEFT, y: 24 }} width={APPS_W} onFocus={() => show('apps')} onClose={() => close('apps')}>
              <div className="grid grid-cols-4 gap-x-3 gap-y-6 p-6">
                {apps.map((a) => (
                  <a key={a.slug} href={a.url} target="_blank" rel="noopener" className="group flex flex-col items-center text-center">
                    <span className={`relative h-[68px] w-[68px] overflow-hidden rounded-[22%] shadow-[0_2px_6px_rgb(0_0_0/.18)] transition-transform duration-200 group-hover:-translate-y-0.5 ${a.soon ? 'opacity-50 grayscale-[.3]' : ''}`}>
                      <Image src={a.icon} alt="" fill sizes="68px" className="object-cover" />
                    </span>
                    <span className="mt-2 text-[12.5px] font-medium leading-tight text-[#0E0E0D]">{a.name}</span>
                    <span className="mt-0.5 text-[11px] leading-tight text-[#0E0E0D]/50">{a.category}</span>
                  </a>
                ))}
              </div>
            </Window>
          )}
          {open.includes('websites') && (
            <Window key="websites" id="websites" title="Websites" subtitle={`${sites.length} live`} desk={desk} z={z('websites')} start={{ x: SITES_X, y: 24 }} width={SITES_W} onFocus={() => show('websites')} onClose={() => close('websites')}>
              <div className="grid grid-cols-2 gap-x-5 gap-y-4 p-6">
                {sites.map((s, i) => {
                  const body = (
                    <>
                      <span className={`relative block overflow-hidden rounded-[10px] bg-[#e6e6e2] shadow-[0_1px_3px_rgb(0_0_0/.15)] ${i === 0 ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}>
                        <Image src={s.shot} alt="" fill sizes={i === 0 ? '560px' : '280px'} className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                      </span>
                      <span className="mt-2 flex items-baseline justify-between gap-2">
                        <span className="text-[13px] font-medium text-[#0E0E0D]">{s.name}</span>
                        <span className="text-[11px] text-[#0E0E0D]/50">{s.url ? '↗' : 'Offline'}</span>
                      </span>
                      <span className="block text-[11px] text-[#0E0E0D]/50">{s.category}</span>
                    </>
                  );
                  return s.url ? (
                    <a key={s.name} href={s.url} target="_blank" rel="noopener" className={`group block ${i === 0 ? 'col-span-2' : ''}`}>
                      {body}
                    </a>
                  ) : (
                    <div key={s.name} className="group">
                      {body}
                    </div>
                  );
                })}
              </div>
            </Window>
          )}
        </AnimatePresence>

        <Dock links={links} onApps={() => show('apps')} onSites={() => show('websites')} />
      </div>
    </div>
  );
}

function Folder({ className = 'h-[52px] w-[64px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 52" className={`${className} drop-shadow-[0_2px_4px_rgb(0_0_0/.25)]`} aria-hidden="true">
      <path d="M2 8a5 5 0 0 1 5-5h16l6 6h28a5 5 0 0 1 5 5v31a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5z" fill="#5aa9f0" />
      <path d="M2 17a5 5 0 0 1 5-5h50a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5z" fill="#7cc0f7" />
    </svg>
  );
}

function DeskIcon({ label, children, onOpen, href, selected }: { label: string; children: ReactNode; onOpen?: () => void; href?: string; selected?: boolean }) {
  const cls = 'group flex w-[88px] flex-col items-center gap-1 rounded-md p-1 outline-none focus-visible:bg-white/15';
  const inner = (
    <>
      {children}
      <span className={`rounded px-1.5 text-[12px] font-medium [text-shadow:0_1px_2px_rgb(0_0_0/.5)] ${selected ? 'bg-[#2a6fdb]' : ''}`}>{label}</span>
    </>
  );
  return href ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onOpen} className={cls}>
      {inner}
    </button>
  );
}

function Window({
  id,
  title,
  subtitle,
  children,
  desk,
  z,
  start,
  width,
  onFocus,
  onClose,
}: {
  id: WinId;
  title: string;
  subtitle: string;
  children: ReactNode;
  desk: React.RefObject<HTMLDivElement | null>;
  z: number;
  start: { x: number | string; y: number };
  width: number | string;
  onFocus: () => void;
  onClose: () => void;
}) {
  const controls = useDragControls();
  const reduce = useReducedMotion();
  return (
    <motion.section
      aria-label={title}
      drag
      dragListener={false}
      dragControls={controls}
      dragConstraints={desk}
      dragMomentum={false}
      dragElastic={0.05}
      onPointerDown={onFocus}
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
      transition={{ duration: 0.5, ease: EASE }}
      style={{ left: start.x, top: start.y, width, zIndex: z }}
      className="absolute max-w-[calc(100vw-48px)] overflow-hidden rounded-[14px] bg-[#F2F2EF]/95 shadow-[0_24px_70px_-12px_rgb(0_0_0/.55),0_0_0_0.5px_rgb(0_0_0/.25)] backdrop-blur-2xl"
      data-window={id}
    >
      <div
        onPointerDown={(e) => controls.start(e)}
        className="flex h-11 cursor-grab touch-none items-center gap-2 border-b border-black/10 px-4 active:cursor-grabbing"
      >
        <button type="button" onClick={onClose} aria-label={`Close ${title}`} className="group/close flex h-3 w-3 items-center justify-center rounded-full bg-[#FF5F57]">
          <span className="text-[9px] leading-none text-black/60 opacity-0 group-hover/close:opacity-100">×</span>
        </button>
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-[13px] font-semibold text-[#0E0E0D]">{title}</span>
        <span className="ml-auto text-[12px] text-[#0E0E0D]/50">{subtitle}</span>
      </div>
      {children}
    </motion.section>
  );
}

type DockItem = { label: string; icon: ReactNode; bg: string; href?: string; onClick?: () => void };

function Dock({ links, onApps, onSites }: { links: DesktopLinks; onApps: () => void; onSites: () => void }) {
  const mouseX = useMotionValue(Infinity);
  const g = 'h-[46%] w-[46%]';
  const items: DockItem[] = [
    { label: 'Titanix Studio', href: links.site, icon: <LogoMark size={30} />, bg: 'bg-[#0E0E0D] text-white' },
    { label: 'Apps', onClick: onApps, icon: <Folder className="w-[88%]" />, bg: '' },
    { label: 'Websites', onClick: onSites, icon: <Folder className="w-[88%]" />, bg: '' },
    { label: 'Book a call', href: links.booking, icon: <CalendarDays className={g} strokeWidth={1.8} />, bg: 'bg-white text-[#E5484D]' },
    { label: 'Mail', href: `mailto:${links.email}`, icon: <Mail className={g} strokeWidth={1.8} />, bg: 'bg-[#1E8CF5] text-white' },
    { label: 'WhatsApp', href: links.whatsapp, icon: <MessageCircle className={g} strokeWidth={1.8} />, bg: 'bg-[#25D366] text-white' },
    { label: 'Instagram', href: links.instagram, icon: <Instagram className={g} strokeWidth={1.8} />, bg: 'bg-[#1d1d1b] text-white' },
    { label: 'LinkedIn', href: links.linkedin, icon: <Linkedin className={g} strokeWidth={1.8} />, bg: 'bg-[#0A66C2] text-white' },
    { label: 'GitHub', href: links.github, icon: <Github className={g} strokeWidth={1.8} />, bg: 'bg-[#24292F] text-white' },
  ];
  return (
    <nav
      aria-label="Dock"
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="absolute bottom-3 left-1/2 z-40 flex h-[74px] -translate-x-1/2 items-end gap-2.5 rounded-[22px] border border-white/20 bg-white/15 px-2.5 pb-2.5 backdrop-blur-2xl"
    >
      {items.map((it, i) => (
        <DockIcon key={it.label} item={it} mouseX={mouseX} divider={i === 3} />
      ))}
    </nav>
  );
}

function DockIcon({ item, mouseX, divider }: { item: DockItem; mouseX: MotionValue<number>; divider: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect();
    return b ? x - b.left - b.width / 2 : Infinity;
  });
  const sizeRaw = useTransform(distance, [-140, 0, 140], [52, reduce ? 52 : 78, 52]);
  const size = useSpring(sizeRaw, { stiffness: 400, damping: 30, mass: 0.2 });

  const tile = (
    <motion.span
      ref={ref}
      style={{ width: size, height: size }}
      className={`relative flex items-center justify-center overflow-hidden rounded-[23%] ${item.bg || 'bg-transparent'} ${item.bg ? 'shadow-[0_1px_3px_rgb(0_0_0/.3)]' : ''}`}
    >
      {item.icon}
    </motion.span>
  );
  const cls = 'group relative flex flex-col items-center outline-none';
  const tip = (
    <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-black/60 px-2 py-1 text-[12px] opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
      {item.label}
    </span>
  );
  return (
    <>
      {divider && <span className="mx-0.5 h-12 w-px self-center bg-white/25" aria-hidden="true" />}
      {item.href ? (
        <a href={item.href} target={item.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener" aria-label={item.label} className={cls}>
          {tip}
          {tile}
        </a>
      ) : (
        <button type="button" onClick={item.onClick} aria-label={item.label} className={cls}>
          {tip}
          {tile}
        </button>
      )}
    </>
  );
}
