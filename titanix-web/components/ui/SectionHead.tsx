import type { ReactNode } from 'react';
import Reveal from '../motion/Reveal';

interface SectionHeadProps {
  /** Kept for API compatibility; no longer rendered. */
  n?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  /** Heading level: `h1` when this is the page's main heading. */
  as?: 'h1' | 'h2';
}

/** Quiet sentence-case label over a hairline, then a light heading whose lines rise in. */
export default function SectionHead({ label, title, intro, id, as = 'h2' }: SectionHeadProps) {
  return (
    <header>
      <div className="relative pt-4">
        <span aria-hidden="true" className="draw absolute inset-x-0 top-0 h-px bg-titanix-border" />
        <span className="label">{label}</span>
      </div>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <Reveal
          as={as}
          id={id}
          className="display max-w-4xl text-[2.4rem] sm:text-5xl lg:text-[4rem]"
        >
          {title}
        </Reveal>
        {intro && (
          <Reveal as="p" className="max-w-[38ch] text-titanix-muted">
            {intro}
          </Reveal>
        )}
      </div>
    </header>
  );
}
