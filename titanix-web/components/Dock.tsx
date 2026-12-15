'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CONTACT } from '@/lib/data';
import { LogoMark } from './Logo';
import BookingLink from './ui/BookingLink';
import TrackedLink from './ui/TrackedLink';

/**
 * A small dark dock at the bottom centre, on every screen size: the mark,
 * "Book a call" and WhatsApp. It springs up once the hero is passed and
 * steps aside while the contact block or the footer is on screen.
 */
export default function Dock() {
  const reduce = useReducedMotion();
  const [past, setPast] = useState(false);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setCovered(seen.size > 0);
    });
    document.querySelectorAll('#contact, footer').forEach((t) => io.observe(t));
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  const slot = CONTACT.booking[0];
  const show = past && !covered;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="dock"
          role="region"
          aria-label="Quick contact"
          initial={reduce ? { opacity: 0 } : { y: 90, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { y: 90, opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="band-dark fixed bottom-[max(14px,env(safe-area-inset-bottom))] left-1/2 z-40 flex items-center gap-1 rounded-full p-1.5 shadow-[0_24px_60px_-20px_rgba(14,14,13,.6),0_0_0_1px_rgba(242,242,239,.14)]"
          style={{ x: '-50%' }}
        >
          <a href="#top" aria-label="Back to top" className="group flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-titanix-text/10">
            <LogoMark size={22} animate />
          </a>
          {slot ? (
            <BookingLink
              href={slot.url}
              slot={`${slot.label}-dock`}
              className="flex h-11 items-center rounded-full bg-titanix-text px-5 text-[15px] font-medium text-titanix-void transition-colors hover:bg-titanix-text/85"
            >
              Book a call
            </BookingLink>
          ) : (
            <a href="#contact" className="flex h-11 items-center rounded-full bg-titanix-text px-5 text-[15px] font-medium text-titanix-void">
              Start a project
            </a>
          )}
          <TrackedLink
            href={CONTACT.whatsappUrl}
            event="Contact clicked"
            props={{ channel: 'whatsapp-dock' }}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-titanix-text/10"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
            </svg>
          </TrackedLink>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
