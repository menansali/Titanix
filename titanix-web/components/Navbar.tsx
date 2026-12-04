'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'next-view-transitions';
import { LogoMark } from './Logo';
import { OPEN_PALETTE } from './CommandPalette';

const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE));

const LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'How we ship', href: '/#offers' },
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color] duration-[600ms] ease-[var(--ease)] ${
        open ? 'bg-titanix-void' : scrolled ? 'bg-[rgba(11,11,10,.86)]' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[76px] w-full max-w-[80rem] items-center justify-between gap-5 px-5 sm:px-8">
        <Link href="/" aria-label="Titanix home" className="flex items-center gap-2.5 text-[19px] font-semibold tracking-[-0.02em] text-titanix-text">
          <LogoMark size={30} />
          Titanix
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
          <Link href="/#contact" className="btn-ghost !h-[42px] !px-[18px] !text-[15px]">
            Start a project
          </Link>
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
        <div className="mx-auto w-full max-w-[80rem] px-5 pb-6 sm:px-8 s9:hidden">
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
          <Link href="/#contact" onClick={() => setOpen(false)} className="btn-primary mt-6 w-full">
            Start a project
          </Link>
        </div>
      )}
    </header>
  );
}
