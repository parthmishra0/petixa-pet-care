'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { BANDS, BODY, FACE, HEAD, MOUTH, NOSE } from './paths';

const RED = '#EA3829';
const EYES = [[552, 1013], [1096, 1013]] as const;

/**
 * The Petixa dog. His pagri is re-tied in a new colour when `color` changes, and `wraps` sets how many
 * of its four bands are on. His eyes follow the pointer, and he blinks when tapped.
 */
export default function Pagri({ color = RED, wraps = 4, className = '', still = false, ghost = '#F3D9D5' }: { color?: string; wraps?: number; className?: string; still?: boolean; ghost?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const svg = useRef<SVGSVGElement>(null);
  const [cloth, setCloth] = useState({ under: color, over: color, turn: 0 });
  const [blink, setBlink] = useState(0);

  // Keep the old colour underneath while the new cloth is wound over it.
  useEffect(() => { setCloth((c) => (c.over === color ? c : { under: c.over, over: color, turn: c.turn + 1 })); }, [color]);

  useEffect(() => {
    if (still) return;
    let frame = 0;
    const look = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = svg.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.48);
        const d = Math.hypot(dx, dy) || 1, reach = Math.min(1, d / 260) * 26;
        el.style.setProperty('--look-x', `${(dx / d) * reach}px`);
        el.style.setProperty('--look-y', `${(dy / d) * reach}px`);
      });
    };
    window.addEventListener('pointermove', look, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', look); };
  }, [still]);

  return (
    <svg ref={svg} viewBox="-50 -50 1748 2149" aria-hidden focusable="false" className={`pagri select-none ${className}`} onClick={still ? undefined : () => setBlink((b) => b + 1)}>
      <defs>
        {BANDS.map((b, i) => (
          <mask key={i} id={`${id}w${i}`} maskUnits="userSpaceOnUse" x="-100" y="-100" width="1900" height="1400">
            <path key={cloth.turn} d={b.wrap} pathLength={1} fill="none" stroke="#fff" strokeWidth={340} className={cloth.turn ? 'pagri-wind' : undefined} style={{ animationDelay: `${i * 90}ms` }} />
          </mask>
        ))}
      </defs>
      {/* White edge, so he reads on any colour. */}
      <g fill="#fff" stroke="#fff" strokeWidth={84} strokeLinejoin="round">
        <path d={BODY} /><path d={HEAD} />
        {BANDS.map((b, i) => <path key={i} d={b.d} style={{ opacity: i < wraps ? 1 : 0, transition: 'opacity .3s' }} />)}
      </g>
      <path d={BODY} fill={RED} />
      <path d={HEAD} fill={RED} />
      <path d={FACE} fill="#fff" />
      <path d={MOUTH} fill={RED} fillRule="evenodd" />
      <path d={NOSE} fill={RED} fillRule="evenodd" />
      {EYES.map(([x, y]) => (
        <g key={`${x}-${blink}`} className={blink ? 'pagri-blink' : undefined}>
          <circle cx={x} cy={y} r={95} fill={RED} /><circle cx={x} cy={y} r={60} fill="#fff" />
          <circle className="pagri-pupil" cx={x} cy={y} r={30} fill={RED} />
        </g>
      ))}
      {BANDS.map((b, i) => (
        <g key={i}>
          {wraps < 4 && <path d={b.d} fill={ghost} />}
          <g className="pagri-band" data-on={i < wraps || undefined}>
            <path d={b.d} fill={cloth.under} />
            <path d={b.d} fill={cloth.over} mask={`url(#${id}w${i})`} />
          </g>
        </g>
      ))}
    </svg>
  );
}
