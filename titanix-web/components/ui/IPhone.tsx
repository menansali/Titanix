import type { CSSProperties, ReactNode } from 'react';

/**
 * A drawn iPhone (Pro proportions, black titanium): a titanium band with a
 * bevel highlight, a black bezel, Dynamic Island, side buttons and a faint
 * glass glare. Every measurement is in cqw of the phone's own width, so it
 * scales from a 200px thumbnail to a 360px stage without changing shape.
 * Put a raw, full-screen app screen in `children` (it fills the display).
 * Styles live in globals.css under `.iphone`.
 */
export default function IPhone({
  children,
  className = '',
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`iphone ${className}`} style={style}>
      <span className="iphone-btn iphone-action" />
      <span className="iphone-btn iphone-vol-up" />
      <span className="iphone-btn iphone-vol-down" />
      <span className="iphone-btn iphone-power" />
      <span className="iphone-btn iphone-camera" />
      <div className="iphone-body">
        <div className="iphone-bezel">
          <div className="iphone-screen">
            {children}
            <span className="iphone-glare" />
          </div>
          <span className="iphone-island" />
        </div>
      </div>
    </div>
  );
}
