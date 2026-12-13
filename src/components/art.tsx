import Reveal from '@/components/Reveal';

/* Petixa pet artwork. Everything here is decorative: aria-hidden, non-interactive, inline SVG using
   the theme tokens (text-brand, text-sage, text-blush). No emoji, no yellow or gold. */

const CORAL = '#F4B3AA';
const A = { 'aria-hidden': true, focusable: 'false', className: 'art' } as const;

/** A single paw, drawn in a 24x24 box, pointing up. */
export function Paw({ kind = 'dog', x = 0, y = 0, size = 24, rot = 0, i = 0 }: { kind?: 'dog' | 'cat'; x?: number; y?: number; size?: number; rot?: number; i?: number }) {
  const k = size / 24;
  return (
    <g className="paw-step" style={{ ['--i' as string]: i }} transform={`translate(${x} ${y}) rotate(${rot}) scale(${k}) translate(-12 -12)`}>
      {kind === 'dog' ? (
        <>
          <ellipse cx="12" cy="16.4" rx="5.2" ry="4.2" />
          <ellipse cx="5.2" cy="11" rx="1.9" ry="2.5" transform="rotate(-18 5.2 11)" />
          <ellipse cx="9.2" cy="6.6" rx="2" ry="2.8" transform="rotate(-6 9.2 6.6)" />
          <ellipse cx="14.8" cy="6.6" rx="2" ry="2.8" transform="rotate(6 14.8 6.6)" />
          <ellipse cx="18.8" cy="11" rx="1.9" ry="2.5" transform="rotate(18 18.8 11)" />
        </>
      ) : (
        <>
          <path d="M12 21c-3.3 0-5.6-1.6-5.6-3.7 0-2.3 2.6-5.3 5.6-5.3s5.6 3 5.6 5.3C17.6 19.4 15.3 21 12 21z" />
          <circle cx="5.6" cy="11.6" r="1.9" />
          <circle cx="9.4" cy="7.4" r="2" />
          <circle cx="14.6" cy="7.4" r="2" />
          <circle cx="18.4" cy="11.6" r="1.9" />
        </>
      )}
    </g>
  );
}

/** Organic, curving trail of alternating dog and cat paws. Fades in as it scrolls into view. */
export function PawTrail({ n = 9, kinds = 'mixed', amp = 26, height = 90, width = 640, tone = 'text-sage/35', className = '', size = 18, flip = false }:
  { n?: number; kinds?: 'mixed' | 'dog' | 'cat'; amp?: number; height?: number; width?: number; tone?: string; className?: string; size?: number; flip?: boolean }) {
  const pts = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    const x = 20 + t * (width - 40);
    const wave = (u: number) => height / 2 + amp * Math.sin(u * Math.PI * 2.2) * (flip ? -1 : 1);
    const y = wave(t) + (i % 2 ? 7 : -7);
    const dy = wave(Math.min(1, t + 0.01)) - wave(Math.max(0, t - 0.01));
    const dx = (width - 40) * 0.02;
    return { x, y, rot: (Math.atan2(dy, dx) * 180) / Math.PI + 90, kind: (kinds === 'mixed' ? (i % 2 ? 'cat' : 'dog') : kinds) as 'dog' | 'cat', i };
  });
  return (
    <Reveal className={`${className}`}>
      <svg {...A} viewBox={`0 0 ${width} ${height}`} className={`art block w-full ${tone}`} fill="currentColor">
        {pts.map((p) => <Paw key={p.i} {...p} size={size} />)}
      </svg>
    </Reveal>
  );
}

/** Frames a section edge with a paw trail. Parent must be `relative` with `overflow-x-clip`. */
export function TrailLayer({ className = '', ...rest }: { className?: string } & Parameters<typeof PawTrail>[0]) {
  return <div aria-hidden className={`pointer-events-none absolute z-0 ${className}`}><PawTrail {...rest} /></div>;
}

/** Soft paw-print divider for between content blocks. */
export function PawDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none flex items-center gap-4 text-sage/40 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-current" />
      <svg {...A} viewBox="0 0 96 24" className="art h-5 w-auto" fill="currentColor"><Paw kind="dog" x={14} y={12} size={20} rot={-14} /><Paw kind="cat" x={48} y={12} size={20} /><Paw kind="dog" x={82} y={12} size={20} rot={14} /></svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-current" />
    </div>
  );
}

/** Cat head and ears peeking over the top edge of a card. Sits with its base on the edge. */
export function PeekingCat({ className = '', small = false, tone = 'text-sage' }: { className?: string; small?: boolean; tone?: string }) {
  return (
    <svg {...A} viewBox="0 0 120 54" className={`art absolute z-10 ${tone} ${small ? 'h-7 w-[3.9rem] -top-[1.72rem]' : 'h-[3.4rem] w-[7.5rem] -top-[3.35rem]'} ${className}`} fill="currentColor">
      <path d="M26 54C24 40 26 30 32 24L30 4c-.2-1.6 1.6-2.4 2.8-1.4L48 14c8-2.6 16-2.6 24 0L87.2 2.6c1.2-1 3-.2 2.8 1.4l-2 20c6 6 8 16 6 30z" />
      <ellipse cx="48" cy="33" rx="3.2" ry="4" fill="rgb(var(--bg))" /><ellipse cx="72" cy="33" rx="3.2" ry="4" fill="rgb(var(--bg))" />
      <ellipse cx="48.6" cy="33.4" rx="1.3" ry="2.6" /><ellipse cx="72.6" cy="33.4" rx="1.3" ry="2.6" />
      <path d="M57.5 41.5h5l-2.5 3z" fill={CORAL} />
      <ellipse cx="42" cy="52" rx="7" ry="3.2" fill="rgb(var(--bg))" opacity=".9" /><ellipse cx="78" cy="52" rx="7" ry="3.2" fill="rgb(var(--bg))" opacity=".9" />
    </svg>
  );
}

/** Sitting cat, front view. Rests on a baseline. */
export function CatSilhouette({ className = '', eyes = false }: { className?: string; eyes?: boolean }) {
  return (
    <svg {...A} viewBox="0 0 84 86" className={`art ${className}`} fill="currentColor">
      <path d="M14 86C10 66 16 48 27 41c-5-6-5-14-1-21L24 4c-.2-1.4 1.4-2.2 2.5-1.3L38 12c3-.8 7-.8 10 0L59.500 2.700c1.100-.9 2.700-.1 2.500 1.300l-2 16c4 7 4 15-1 21 11 7 17 25 13 45z" />
      <path d="M58 82c18 2 24-14 14-26" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {eyes && <><ellipse cx="36" cy="27" rx="2.6" ry="3.4" fill="rgb(var(--bg))" /><ellipse cx="50" cy="27" rx="2.6" ry="3.4" fill="rgb(var(--bg))" /></>}
    </svg>
  );
}

/** Sitting dog in profile, facing right, with an optional wagging tail. */
export function DogSilhouette({ className = '', wag = true, eyes = false }: { className?: string; wag?: boolean; eyes?: boolean }) {
  return (
    <svg {...A} viewBox="0 0 110 92" className={`art ${className}`} fill="currentColor">
      <path className={wag ? 'wag' : undefined} style={{ ['--wag-x' as string]: '20px', ['--wag-y' as string]: '82px' }} d="M20 82C6 82 0 68 5 54" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M18 92C12 74 18 58 32 52c4-8 6-18 12-24 0-8 2-16 8-20 6-4 14-3 18 2l6 5c6 2 14 6 20 12 3 3 2 8-2 9l-14 3c-1 6-3 12-4 18 4 14 3 26 5 35z" />
      <path d="M52 14c-7-2-13 3-12 12 1 9 4 16 9 17 6 0 8-9 7-17-.4-6-1.700-10-4-12z" fill="rgb(var(--bg))" opacity=".16" />
      {eyes && <circle cx="76" cy="26" r="2.4" fill="rgb(var(--bg))" />}
    </svg>
  );
}

/** Friendly dog and cat side by side, for unlock and empty states. */
export function PetPair({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none flex items-end justify-center gap-2 ${className}`}>
      <DogSilhouette className="h-24 w-auto text-sage" eyes />
      <CatSilhouette className="h-[5.4rem] w-auto text-[#F4B3AA]" eyes />
    </div>
  );
}

/** Dog and cat resting along the top edge of the footer, with a wagging tail. The footer must be relative. */
export function FooterPets() {
  return (
    <div aria-hidden className="pointer-events-none absolute bottom-full right-5 flex items-end gap-1 text-accent sm:right-[12%]">
      <CatSilhouette className="h-12 w-auto sm:h-16" />
      <DogSilhouette className="h-12 w-auto sm:h-[4.4rem]" />
    </div>
  );
}

/** Leash curling across a page header, ending in a loop. */
export function LeashTrail({ className = '' }: { className?: string }) {
  return (
    <svg {...A} viewBox="0 0 520 90" className={`art text-sage/40 ${className || "w-full"}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M6 70C70 20 130 20 190 52S320 84 380 40" strokeDasharray="2 9" />
      <circle cx="402" cy="34" r="20" strokeWidth="3" /><circle cx="402" cy="34" r="12" opacity=".5" />
      <g fill="currentColor" stroke="none"><Paw kind="dog" x={470} y={52} size={26} rot={18} /><Paw kind="cat" x={500} y={22} size={20} rot={30} /></g>
    </svg>
  );
}

/** Cozy roof sheltering a curled-up dog and cat. Line art in sage and blush-coral. */
export function HomeShelter({ className = '' }: { className?: string }) {
  return (
    <svg {...A} viewBox="0 0 340 250" className={`art ${className}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="170" cy="228" rx="150" ry="9" fill="rgb(var(--sage-soft))" />
      <path d="M30 118L170 22l140 96" stroke="rgb(var(--sage))" strokeWidth="5" />
      <path d="M52 104v120h236V104" stroke="rgb(var(--sage))" strokeWidth="4" fill="rgb(var(--blush))" />
      <rect x="236" y="38" width="20" height="36" rx="3" fill="rgb(var(--sage-soft))" stroke="rgb(var(--sage))" strokeWidth="4" transform="rotate(8 246 56)" />
      <path d="M170 74c-8-9-22-2-16 9 3 5 10 10 16 14 6-4 13-9 16-14 6-11-8-18-16-9z" fill="rgb(var(--brand))" stroke="none" />
      {/* dog, curled */}
      <path d="M78 214c-6-22 6-42 30-44 22-2 40 8 44 28 2 8-2 16-8 16z" fill="#fff" stroke="rgb(var(--sage))" strokeWidth="4" />
      <circle cx="146" cy="186" r="17" fill="#fff" stroke="rgb(var(--sage))" strokeWidth="4" />
      <path d="M134 176c-10 2-14 14-8 22 4-2 8-10 8-22z" fill="rgb(var(--sage))" stroke="none" />
      <circle cx="150" cy="184" r="2.2" fill="rgb(var(--sage))" stroke="none" /><circle cx="160" cy="190" r="2.6" fill="rgb(var(--sage))" stroke="none" />
      <path d="M80 206c-12 0-16-14-8-22" stroke="rgb(var(--sage))" strokeWidth="4" />
      {/* cat, curled */}
      <path d="M196 214c-4-22 10-40 34-40s40 18 36 40z" fill="rgb(var(--sage-soft))" stroke="rgb(var(--sage))" strokeWidth="4" />
      <path d="M205 186l-4-18 14 8M232 178l12-14 4 18" fill="rgb(var(--sage-soft))" stroke="rgb(var(--sage))" strokeWidth="4" />
      <path d="M216 192c3 3 8 3 11 0M236 192c3 3 8 3 11 0" stroke="rgb(var(--sage))" strokeWidth="3" />
      <path d="M268 212c18 2 26-12 18-24" stroke="rgb(var(--sage))" strokeWidth="4" />
      <path d="M212 160c0-8 6-8 6-14M244 156c0-7 6-7 6-13" stroke="#F4B3AA" strokeWidth="3" />
    </svg>
  );
}

/** Friendly line-art dog carrying a letter. */
export function DogWithLetter({ className = '' }: { className?: string }) {
  return (
    <svg {...A} viewBox="0 0 300 230" className={`art ${className}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="150" cy="212" rx="120" ry="8" fill="rgb(var(--sage-soft))" />
      <path d="M96 210c-4-34 6-64 34-76h40c28 12 38 42 34 76z" fill="#fff" stroke="rgb(var(--ink))" strokeWidth="4" />
      <path className="wag" style={{ ['--wag-x' as string]: '216px', ['--wag-y' as string]: '200px' }} d="M216 200c26-2 36-28 24-48" stroke="rgb(var(--ink))" strokeWidth="5" />
      <circle cx="150" cy="96" r="42" fill="#fff" stroke="rgb(var(--ink))" strokeWidth="4" />
      <path d="M116 70c-22 4-30 28-20 52 10-4 18-20 20-52zM184 70c22 4 30 28 20 52-10-4-18-20-20-52z" fill="rgb(var(--sage))" stroke="rgb(var(--ink))" strokeWidth="4" />
      <circle cx="135" cy="90" r="4" fill="rgb(var(--ink))" stroke="none" /><circle cx="165" cy="90" r="4" fill="rgb(var(--ink))" stroke="none" />
      <path d="M144 106h12l-6 7z" fill="rgb(var(--ink))" stroke="rgb(var(--ink))" strokeWidth="2" />
      <rect x="112" y="118" width="76" height="52" rx="5" fill="rgb(var(--blush))" stroke="rgb(var(--brand))" strokeWidth="4" />
      <path d="M114 122l36 28 36-28" stroke="rgb(var(--brand))" strokeWidth="4" />
      <g fill="rgb(var(--sage))" stroke="none" opacity=".55"><Paw kind="dog" x={34} y={176} size={22} rot={-20} /><Paw kind="cat" x={62} y={150} size={18} rot={-10} /><Paw kind="dog" x={252} y={64} size={20} rot={24} /></g>
    </svg>
  );
}

/* ---- Pet-themed icons for standards cards (24px, stroke) ---- */
const ICON = { ...A, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
export const LeashIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...ICON} className={`art ${className}`}><circle cx="17.500" cy="6.500" r="3.500" /><path d="M15 9C9 11 11 16 6 17.500" /><path d="M4 16.500c-1.500.4-2 2-1 3 1 1 2.600.6 3-1" /><circle cx="17.500" cy="6.500" r="1" /></svg>
);
export const VetPawIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...ICON} className={`art ${className}`}><path d="M12 21c-3.500 0-6-1.800-6-4 0-2.300 2.800-5 6-5s6 2.700 6 5c0 2.200-2.500 4-6 4z" /><path d="M12 14.500v4M10 16.500h4" /><circle cx="5" cy="9.500" r="1.500" /><circle cx="9" cy="5.500" r="1.500" /><circle cx="15" cy="5.500" r="1.500" /><circle cx="19" cy="9.500" r="1.500" /></svg>
);
export const PhotoPawIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...ICON} className={`art ${className}`}><path d="M4 8h3l1.500-2.500h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z" /><path d="M12 17.500c-2 0-3.400-1-3.400-2.300 0-1.400 1.600-3 3.400-3s3.400 1.600 3.400 3c0 1.300-1.400 2.300-3.400 2.300z" /></svg>
);
export const HomeHeartIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...ICON} className={`art ${className}`}><path d="M3 11l9-7.500 9 7.500" /><path d="M5.500 9.500V20h13V9.500" /><path d="M12 17c-2.500-1.600-3.800-3-3.800-4.400a2 2 0 013.800-.8 2 2 0 013.800.8c0 1.400-1.300 2.800-3.800 4.400z" /></svg>
);

/** A dog's tail that wags, for peeking out from behind cards and tiles. Drawn pointing up and to the right. */
export function WagTail({ className = '', tone = 'text-[#C98A5E]' }: { className?: string; tone?: string }) {
  return (
    <svg {...A} viewBox="0 0 60 80" className={`art ${tone} ${className}`} fill="none">
      <path className="wag" style={{ ['--wag-x' as string]: '10px', ['--wag-y' as string]: '74px' }} d="M10 74C8 52 18 34 30 24c8-7 14-14 16-20" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
    </svg>
  );
}

/** A cat's tail with a curl at the tip, swaying slowly. */
export function CatTail({ className = '', tone = 'text-ink' }: { className?: string; tone?: string }) {
  return (
    <svg {...A} viewBox="0 0 70 110" className={`art ${tone} ${className}`} fill="none">
      <path className="sway" d="M14 106C10 80 26 66 34 50c8-16 4-30-6-34-9-4-17 4-13 12 3 6 11 5 12-1" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

/** Very faint paw trails behind every page. Fixed, so they stay put as you scroll. */
export function PawBackdrop() {
  const trail = (pts: Array<[number, number, number]>, kind: 'dog' | 'cat', tone: string) => (
    <g className={tone}>{pts.map(([x, y, r], i) => <Paw key={i} kind={kind} x={x + (i % 2 ? 9 : -9)} y={y} rot={r} size={22} />)}</g>
  );
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg {...A} viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" className="art h-full w-full" fill="currentColor">
        {trail([[40, 860, 20], [90, 790, 28], [150, 730, 36], [220, 680, 44], [300, 650, 60], [380, 640, 76], [460, 650, 90]], 'dog', 'text-sage/[0.07]')}
        {trail([[1180, 60, 200], [1120, 120, 210], [1070, 190, 216], [1030, 270, 200], [1010, 350, 186], [1010, 430, 180]], 'cat', 'text-brand/[0.06]')}
        {trail([[700, 900, -10], [720, 820, -6], [760, 750, 10], [820, 700, 30], [890, 670, 50]], 'dog', 'text-brand/[0.05]')}
      </svg>
    </div>
  );
}

/** Paws that step across an area one after another, then fade, on a loop. */
export function WalkingPaws({ className = '', tone = 'text-ink/10', n = 8 }: { className?: string; tone?: string; n?: number }) {
  return (
    <svg {...A} viewBox={`0 0 ${n * 40 + 20} 60`} className={`art ${tone} ${className}`} fill="currentColor">
      {Array.from({ length: n }, (_, i) => (
        <g key={i} className="paw-walk" style={{ ['--i' as string]: i, ['--n' as string]: n }}>
          <Paw kind="dog" x={24 + i * 40} y={i % 2 ? 40 : 20} rot={90} size={20} />
        </g>
      ))}
    </svg>
  );
}

/** Drawn stand-ins for photos on sample cards, so the preview still feels real. Four scenes to flip through. */
export function SampleScene({ i = 0, className = '' }: { i?: number; className?: string }) {
  const scenes = [
    <div key="a" className="absolute inset-0 bg-gradient-to-br from-[#FFE3DC] via-[#FFD1C7] to-[#F7A99B]"><DogSilhouette className="absolute bottom-[18%] left-1/2 h-[48%] w-auto -translate-x-1/2 text-[#7A3B2E]" eyes /></div>,
    <div key="b" className="absolute inset-0 bg-gradient-to-br from-sit-soft via-[#CFE3F7] to-[#9CC3EA]"><CatSilhouette className="absolute bottom-[18%] left-1/2 h-[46%] w-auto -translate-x-1/2 text-[#123B63]" eyes /></div>,
    <div key="c" className="absolute inset-0 bg-gradient-to-br from-walk-soft via-[#C8E7E3] to-[#8FCBC3]"><LeashTrail className="absolute left-0 top-[30%] w-full text-walk/70" /></div>,
    <div key="d" className="absolute inset-0 bg-gradient-to-br from-aasra-soft via-[#CDEFD5] to-[#9AD8A9]"><HomeShelter className="absolute bottom-[16%] left-1/2 h-[50%] w-auto -translate-x-1/2" /></div>,
  ];
  return <div aria-hidden className={`absolute inset-0 ${className}`}>{scenes[((i % 4) + 4) % 4]}</div>;
}

/** Four-point sparkle, like the little stars on a soft pastel app screen. */
export function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg {...A} viewBox="0 0 24 24" className={`art ${className}`} fill="currentColor">
      <path d="M12 0c.9 6.200 2.800 8.100 12 12-9.200 3.900-11.100 5.800-12 12-.9-6.200-2.800-8.100-12-12 9.200-3.900 11.100-5.800 12-12z" />
    </svg>
  );
}

/** Soft pink circles and sparkles drawn behind a section. The parent must be relative and clip overflow. */
export function SoftDecor({ dense = false }: { dense?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <span className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#FBDAD5] opacity-70 blur-[2px]" />
      <span className="absolute -right-20 top-1/3 h-64 w-64 rounded-full bg-[#FDE7E2] opacity-80" />
      {dense && <span className="absolute bottom-[-6rem] left-1/3 h-56 w-56 rounded-full bg-[#FBDAD5] opacity-50" />}
      <Sparkle className="absolute left-[8%] top-[18%] h-4 w-4 text-brand/40" />
      <Sparkle className="absolute right-[12%] top-[10%] h-6 w-6 text-brand/30" />
      <Sparkle className="absolute right-[42%] top-[6%] h-3 w-3 text-brand/40" />
      {dense && <Sparkle className="absolute bottom-[14%] left-[46%] h-5 w-5 text-brand/25" />}
      {dense && <Sparkle className="absolute bottom-[22%] right-[6%] h-3 w-3 text-brand/40" />}
    </div>
  );
}
