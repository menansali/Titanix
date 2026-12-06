'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { prefersReducedMotion } from '@/lib/motion';

const EASE = 'ease-[cubic-bezier(.19,1,.22,1)]';
const HOLD_MS = 2600;

/**
 * What an iPhone's display shows for one app: its screen recording when there
 * is one (`reel`), otherwise its raw screens, crossfading one after another.
 * Only runs while `playing` and on screen; under reduced motion it stays on
 * the first screen (a recording gets controls instead of autoplay).
 */
export default function PhoneScreens({
  screens,
  reel,
  poster,
  label,
  playing = true,
  priority = false,
  sizes = '320px',
}: {
  screens: string[];
  reel?: string;
  poster?: string;
  label: string;
  playing?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const run = playing && visible;

  // Recording: play while running, rewind when it hands the stage back.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (prefersReducedMotion()) {
      v.controls = true;
      return;
    }
    if (run) v.play().catch(() => (v.controls = true));
    else {
      v.pause();
      if (!playing) v.currentTime = 0;
    }
  }, [run, playing]);

  // Screens: step through while running, back to the first when inactive.
  useEffect(() => {
    if (reel || screens.length < 2) return;
    if (!playing) {
      setI(0);
      return;
    }
    if (!run || prefersReducedMotion()) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % screens.length), HOLD_MS);
    return () => window.clearInterval(t);
  }, [run, playing, reel, screens.length]);

  return (
    <div ref={box} className="absolute inset-0">
      {reel ? (
        <video
          ref={video}
          src={reel}
          poster={poster ?? reel.replace(/\.mp4$/, '.jpg')}
          aria-label={label}
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      ) : (
        screens.map((src, n) => (
          <Image
            key={src}
            src={src}
            alt={n === 0 ? label : ''}
            fill
            sizes={sizes}
            priority={priority && n === 0}
            className={`object-cover object-top transition-[opacity,transform] duration-[900ms] ${EASE} motion-reduce:transition-none ${
              n === i ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
            }`}
          />
        ))
      )}
    </div>
  );
}
