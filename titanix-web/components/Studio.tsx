import { Link } from 'next-view-transitions';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { DESIGNER, FOUNDER } from '@/lib/data';
import Reveal from './motion/Reveal';

export default function Studio() {
  return (
    <section id="studio" className="section !pt-0" aria-labelledby="studio-title">
      <div className="grid grid-cols-1 items-start gap-[6vw] s9:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className={DESIGNER ? 'grid max-w-[520px] grid-cols-2 gap-3 s9:max-w-none' : 'max-w-[360px] s9:max-w-none'}>
          {[FOUNDER, ...(DESIGNER ? [DESIGNER] : [])].map((m) => (
            <figure key={m.name} className="m-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-titanix-deep">
                <Image
                  src={m.photo}
                  alt={`${m.name}, ${m.role.toLowerCase()} of Titanix Studio`}
                  fill
                  sizes={DESIGNER ? '(min-width: 900px) 20vw, 260px' : '(min-width: 900px) 40vw, 360px'}
                  className="object-cover [filter:grayscale(1)_contrast(1.05)]"
                />
              </div>
              <figcaption className="mt-3.5 text-[15px] text-titanix-muted">
                {m.name}, {m.role.toLowerCase()}
              </figcaption>
            </figure>
          ))}
        </div>

        <div>
          <Reveal as="h2" id="studio-title" className="display text-[clamp(36px,4.6vw,64px)]">
            A small studio. You talk to the people who write the code.
          </Reveal>
          <div className="mt-9 grid max-w-[58ch] gap-[22px] text-[19px] leading-[1.55] text-titanix-muted">
            <p className="text-titanix-text">
              Titanix Studio is two of us: a designer who draws every screen before it is built, and a developer who writes the code. Our own apps
              come first. They are where we try things out, and how we know what App Review will say before you submit. We
              design and build websites and web apps the same way, for businesses from a tyre shop in Tetovo to a cleaning
              company in Estonia.
            </p>
            <p>
              We started in 2021 as a hardware-and-software shop: Arduino, Raspberry Pi, LoRa sensor networks, even radio
              propagation modelling on real terrain. That is why we still take on IoT work, and why we are happy to own a product
              from the firmware to the App Store listing. If your product has a device in it,{' '}
              <Link href="/hardware" className="link-quiet">
                we build that side too
              </Link>
              .
            </p>
            <p>
              Every app we ship, ours or a client&apos;s, goes through the same launch process and the same checks before Apple
              sees it.{' '}
              <Link href="/ship" className="link-quiet">
                This is how we ship
              </Link>
              .
            </p>
            <p className="flex flex-wrap gap-x-6 gap-y-3 pt-1 text-[15px]">
              <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="link-quiet">
                LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={FOUNDER.github} target="_blank" rel="noopener noreferrer" className="link-quiet">
                GitHub <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
