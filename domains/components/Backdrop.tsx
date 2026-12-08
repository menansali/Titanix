'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import type { Site } from '@/lib/sites';

const World = dynamic(() => import('./gl/World'), { ssr: false });

/** Mounts the WebGL world over the CSS scene once it can run, then fades it in. */
export function Backdrop({ site }: { site: Site }) {
  const [ok, setOk] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      const c = document.createElement('canvas');
      if (!c.getContext('webgl2') && !c.getContext('webgl')) return;
    } catch {
      return;
    }
    setOk(true);
  }, []);

  useEffect(() => {
    if (ready) document.documentElement.classList.add('gl-on');
  }, [ready]);

  if (!ok) return null;
  return (
    <div className={`gl${ready ? ' is-ready' : ''}`} aria-hidden="true">
      <World site={site} onReady={() => setReady(true)} />
    </div>
  );
}
