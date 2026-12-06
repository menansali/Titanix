'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ScrollTrigger } from '@/lib/motion';
import IPhone from '../ui/IPhone';

/**
 * "What we built" as a reading column next to a sticky image. As each point
 * reaches the middle of the screen it lights up and the image switches to the
 * next screen. With raw in-app `screens` that image is a drawn iPhone; with
 * only App Store images (`screenshots`, which carry their own frames) it is a
 * plain rounded card. On smaller screens each point shows its screen inline.
 * Without either it's just the list.
 */
export default function BuildStory({
  title,
  built,
  screens = [],
  screenshots = [],
}: {
  title: string;
  built: string[];
  screens?: string[];
  screenshots?: string[];
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const phone = screens.length > 0;
  const shots = phone ? screens : screenshots.length ? screenshots : null;

  useEffect(() => {
    const items = listRef.current?.querySelectorAll('li');
    if (!items) return;
    const triggers = [...items].map((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 60%',
        end: 'bottom 60%',
        onToggle: (self) => self.isActive && setActive(i),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <div className={`grid gap-12 ${shots ? 'lg:grid-cols-[1fr_20rem] xl:grid-cols-[1fr_22rem]' : ''} lg:gap-20`}>
      <ol ref={listRef} className="border-t border-titanix-border">
        {built.map((b, n) => (
          <li
            key={b}
            className={`grid grid-cols-[3rem_1fr] border-b border-titanix-border py-7 transition-colors duration-500 sm:grid-cols-[4rem_1fr] lg:py-12 ${
              n === active ? 'text-titanix-text' : 'text-titanix-faint'
            }`}
          >
            <span className={`tabular pt-1 text-sm transition-colors duration-500 ${n === active ? 'text-titanix-muted' : ''}`}>
              {String(n + 1).padStart(2, '0')}
            </span>
            <span className="font-display text-xl font-light leading-snug tracking-[-0.03em] sm:text-3xl">{b}</span>
            {shots && (
              // Below lg there's no sticky phone, so each point carries its own screen.
              phone ? (
                <IPhone className="col-start-2 mt-6 w-[min(62%,14rem)] lg:hidden">
                  <Image src={shots[n % shots.length]} alt={`${title} screen ${(n % shots.length) + 1}`} fill sizes="14rem" className="object-cover object-top" />
                </IPhone>
              ) : (
                <div className="relative col-start-2 mt-5 aspect-[1290/2796] w-[min(62%,15rem)] overflow-hidden rounded-[1.6rem] bg-titanix-deep lg:hidden">
                  <Image src={shots[n % shots.length]} alt={`${title} screen ${(n % shots.length) + 1}`} fill sizes="15rem" className="object-cover" />
                </div>
              )
            )}
          </li>
        ))}
      </ol>

      {shots && (
        <div className="hidden lg:block">
          <div className="sticky top-[12svh]">
            {phone ? (
              <IPhone className="mx-auto" style={{ height: 'min(70svh, 620px)' }}>
              {shots.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt={i === active % shots.length ? `${title} screen ${i + 1}` : ''}
                  fill
                  sizes="22rem"
                  className={`object-cover object-top transition-[opacity,transform] duration-700 ease-[cubic-bezier(.19,1,.22,1)] ${
                    i === active % shots.length ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                  }`}
                />
              ))}
              </IPhone>
            ) : (
              <div className="relative mx-auto aspect-[1290/2796] w-[min(100%,35svh)] overflow-hidden rounded-[1.75rem] bg-titanix-deep">
              {shots.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt={i === active % shots.length ? `${title} screen ${i + 1}` : ''}
                  fill
                  sizes="22rem"
                  className={`object-cover object-top transition-[opacity,transform] duration-700 ease-[cubic-bezier(.19,1,.22,1)] ${
                    i === active % shots.length ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                  }`}
                />
              ))}
              </div>
            )}
            <p className="tabular mt-4 text-center text-sm text-titanix-faint">
              Screen {String((active % shots.length) + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
