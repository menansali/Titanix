'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Link } from 'next-view-transitions';
import { LogoMark, Wordmark } from './Logo';
import { OPEN_PALETTE } from './CommandPalette';
import BookingLink from './ui/BookingLink';
import { CONTACT } from '@/lib/data';

const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE));

const LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#offers' },
  { label: 'How we ship', href: '/ship' },
  { label: 'Studio', href: '/#studio' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mod, setMod] = useState('⌘');

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setMod('Ctrl ');
  }, []);

  // Tucks away while scrolling down, comes back on the way up.
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 240 && y > prev + 2 ? true : y < prev - 2 ? false : hidden);
  });

  return (
    <motion.header
      animate={{ y: hidden && !open ? '-100%' : '0%' }}
      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-[600ms] ease-[var(--ease)] ${
        open ? 'bg-titanix-void' : scrolled ? 'bg-titanix-void/85 shadow-[0_1px_0_rgb(var(--c-ink)/0.08)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[72px] w-full max-w-[90rem] items-center justify-between gap-5 px-5 sm:px-8">
        <Link href="/" aria-label="Titanix Studio home" className="group flex items-center gap-2.5 text-[19px] font-semibold tracking-[-0.02em] text-titanix-text">
          <LogoMark size={30} animate />
          <span>
            <Wordmark /> <span className="font-light text-titanix-muted">Studio</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-[30px] text-[15px] text-titanix-muted s9:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors duration-300 hover:text-titanix-text">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 s9:flex">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Search the site"
            className="flex items-baseline gap-2 text-[15px] text-titanix-muted transition-colors duration-300 hover:text-titanix-text"
          >
            Search
            <span aria-hidden="true" className="text-[13px] text-titanix-faint">
              {mod}K
            </span>
          </button>
          <CallButton className="btn-primary !h-[42px] !px-[18px] !text-[15px]" slot="nav" />
        </div>

        <button
          className="text-titanix-text s9:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto w-full max-w-[90rem] px-5 pb-6 sm:px-8 s9:hidden">
          <ul className="border-t border-titanix-border">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-titanix-border py-4 text-[17px] text-titanix-muted transition-colors hover:text-titanix-text"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openPalette();
                }}
                className="block w-full border-b border-titanix-border py-4 text-left text-[17px] text-titanix-muted transition-colors hover:text-titanix-text"
              >
                Search
              </button>
            </li>
          </ul>
          <CallButton className="btn-primary mt-6 w-full" slot="nav-menu" />
        </div>
      )}
    </motion.header>
  );
}

/** The one main action everywhere: a 15-minute intro call (Cal.com modal). */
function CallButton({ className, slot }: { className: string; slot: string }) {
  const call = CONTACT.booking[0];
  if (!call)
    return (
      <Link href="/#contact" className={className}>
        Start a project
      </Link>
    );
  return (
    <BookingLink href={call.url} slot={`${call.label}-${slot}`} className={className}>
      Book a 15-min call
    </BookingLink>
  );
}
