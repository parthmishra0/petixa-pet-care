import { isNewYearSeason } from '@/lib/season';

type Burst = { x: number; y: number; size: number; color: string; delay?: number; rays?: number; wide?: boolean };

const RED = '#FF5A3C', CORAL = '#FF9B7D', BLUE = '#7FA6F2', WHITE = '#FFFFFF';

/* Positions are percentages of the panel. `wide` bursts are left out on phones, where they would sit behind text. */
const SETS: Record<'home' | 'page' | 'footer', Burst[]> = {
  home: [
    { x: 9, y: 24, size: 300, color: RED, rays: 18 }, { x: 91, y: 20, size: 330, color: BLUE, delay: 1.1, rays: 20 },
    { x: 24, y: 6, size: 170, color: WHITE, delay: 2.2, rays: 14 }, { x: 76, y: 5, size: 180, color: CORAL, delay: 3, rays: 14 },
    { x: 3, y: 66, size: 200, color: BLUE, delay: 2.6, rays: 16, wide: true }, { x: 97, y: 68, size: 220, color: RED, delay: .6, rays: 16, wide: true },
  ],
  page: [
    { x: 96, y: 14, size: 240, color: RED, rays: 18 }, { x: 58, y: 8, size: 150, color: BLUE, delay: 1.4, rays: 14, wide: true },
    { x: 52, y: 92, size: 190, color: CORAL, delay: 2.4, rays: 16, wide: true }, { x: 100, y: 90, size: 200, color: WHITE, delay: 3.1, rays: 16 },
  ],
  footer: [
    { x: 99, y: 14, size: 230, color: RED, rays: 18 }, { x: 52, y: 90, size: 220, color: BLUE, delay: 1.6, rays: 16, wide: true },
    { x: 68, y: 76, size: 170, color: CORAL, delay: 2.8, rays: 14, wide: true },
  ],
};

/** One firework: two rings of rays with a spark at each tip. Drawn once, then opened and faded with CSS. */
function Shell({ rays = 16, color }: { rays?: number; color: string }) {
  const line = (n: number, r1: number, r2: number, dot: number, turn: number) => Array.from({ length: n }, (_, i) => {
    const a = ((i + turn) / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), f = (v: number) => v.toFixed(1);
    return <g key={`${r1}-${i}`}><line x1={f(c * r1)} y1={f(s * r1)} x2={f(c * r2)} y2={f(s * r2)} /><circle cx={f(c * (r2 + 7))} cy={f(s * (r2 + 7))} r={dot} stroke="none" fill={color} /></g>;
  });
  return <g stroke={color} strokeWidth="2.2" strokeLinecap="round">{line(rays, 46, 84, 3, 0)}{line(Math.round(rays / 2), 18, 34, 2, .5)}</g>;
}

/** Fireworks and stars behind a midnight panel. Decoration only. Nothing shows outside the New Year season. */
export default function Fireworks({ set = 'page' }: { set?: keyof typeof SETS }) {
  if (!isNewYearSeason()) return null;
  return (
    <div aria-hidden className="night-sky pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {SETS[set].map((b, i) => (
        <svg key={i} viewBox="-100 -100 200 200" className={`firework absolute ${b.wide ? 'max-lg:hidden' : ''}`}
          style={{ left: `${b.x}%`, top: `${b.y}%`, width: `clamp(${Math.round(b.size * .5)}px, ${(b.size / 14.4).toFixed(1)}vw, ${b.size}px)`, animationDelay: `${b.delay ?? 0}s` }}>
          <Shell rays={b.rays} color={b.color} />
        </svg>
      ))}
    </div>
  );
}
