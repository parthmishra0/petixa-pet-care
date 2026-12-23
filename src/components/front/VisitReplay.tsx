'use client';
import { useEffect, useRef, useState } from 'react';

const LENGTH = 61;
const NOTES = [
  { at: 0, time: '4:02 pm', title: 'Checked in', text: 'Picked Bruno up at the gate. Photo sent.' },
  { at: 28, time: '4:30 pm', title: 'Update from your partner', text: 'Water break at the park. Keeping it slow for his hip.' },
  { at: LENGTH, time: '5:03 pm', title: 'Checked out', text: 'Home safe, fresh water in his bowl.' },
];
const clock = (m: number) => { const t = 2 + Math.round(m); return `${4 + Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} pm`; };
/** How far the street slides past during the whole walk. */
const STREET = 2300;

/** A sample walk you can drag through, with the notes a pet parent would get along the way. */
export default function VisitReplay() {
  const [m, setM] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // The first time it comes into view the walk plays to the water break by itself. Any touch takes over.
  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        if (touched.current) return;
        const t = Math.min(1, (now - start) / 5200);
        setM(28 * t);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  const x = (m / LENGTH) * STREET;
  const resting = Math.abs(m - 28) < 0.6 || m < 0.4 || m > LENGTH - 0.4;
  const swing = resting ? 0 : Math.sin(x / 13) * 24;
  const evening = m / LENGTH;

  return (
    <div ref={box} className="grid gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-10">
      <div>
        <div className="overflow-hidden rounded-[1.75rem]">
          <svg viewBox="0 0 800 440" role="img" aria-label="A partner walking Bruno down a street, past a park and back home" className="block h-auto w-full" preserveAspectRatio="xMidYMid slice">
            <rect width="800" height="440" fill="#BFE4E0" />
            <rect width="800" height="440" fill="#F7B7A6" opacity={evening * 0.9} />
            <circle cx={610 - evening * 60} cy={90 + evening * 150} r="42" fill="#fff" opacity=".9" />
            <g transform={`translate(${-x * 0.25} 0)`} fill="#1F5A54" opacity=".22">
              {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 92 - 20} y={170 - ((i * 53) % 90)} width="78" height="260" rx="6" />)}
            </g>
            <Street x={x} />
            <rect y="372" width="800" height="68" fill="#17433F" />
            <g transform={`translate(${-(x % 120)} 0)`} fill="#fff" opacity=".5">{Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 120} y="408" width="56" height="6" rx="3" />)}</g>
            <Walker swing={swing} />
          </svg>
        </div>
        <label className="mt-5 block">
          <span className="flex items-baseline justify-between gap-4"><span className="font-bold">Drag to walk Bruno</span><span className="text-2xl font-extrabold tabular-nums [font-stretch:115%]">{clock(m)}</span></span>
          <input type="range" min={0} max={LENGTH} step={0.1} value={m} onPointerDown={() => { touched.current = true; }} onChange={(e) => { touched.current = true; setM(Number(e.target.value)); }}
            aria-valuetext={clock(m)} className="walk-range mt-3 w-full" style={{ ['--done' as string]: `${(m / LENGTH) * 100}%` }} />
        </label>
      </div>
      <div className="self-center">
        <p className="text-muted">Sample visit: 60-minute walk with Bruno</p>
        <ol className="mt-4 space-y-3">
          {NOTES.map((n) => {
            const on = m >= n.at - 0.5;
            return (
              <li key={n.time} className={`rounded-3xl p-5 transition-all duration-300 ${on ? 'bg-walk text-white' : 'bg-walk-soft text-walk/70'}`}>
                <p className="flex flex-wrap items-baseline justify-between gap-x-3 font-bold"><span>{n.title}</span><span className="tabular-nums">{n.time}</span></p>
                <p className="mt-1 leading-snug">{n.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

const Tree = ({ x, s = 1, bloom = false }: { x: number; s?: number; bloom?: boolean }) => (
  <g transform={`translate(${x} 372) scale(${s})`}>
    <path d="M0 0V-92" stroke="#5A2A22" strokeWidth="13" strokeLinecap="round" />
    <circle cx="0" cy="-126" r="52" fill={bloom ? '#EA3829' : '#197037'} /><circle cx="-40" cy="-100" r="34" fill={bloom ? '#CF2B1A' : '#1F8344'} /><circle cx="42" cy="-104" r="36" fill={bloom ? '#CF2B1A' : '#1F8344'} />
  </g>
);

const Flats = ({ x, w, h, fill }: { x: number; w: number; h: number; fill: string }) => (
  <g transform={`translate(${x} ${372 - h})`}>
    <rect width={w} height={h} rx="8" fill={fill} />
    {Array.from({ length: Math.floor((h - 60) / 56) }, (_, r) => Array.from({ length: Math.floor((w - 24) / 52) }, (_, c) => (
      <g key={`${r}-${c}`} transform={`translate(${24 + c * 52} ${24 + r * 56})`}><rect width="30" height="30" rx="4" fill="#fff" opacity=".9" /><rect x="-3" y="30" width="36" height="5" rx="2" fill="#2B0D10" opacity=".25" /></g>
    )))}
  </g>
);

/** Gate, shops, park with a water bowl, then the same gate again: the walk ends where it began. */
function Street({ x }: { x: number }) {
  const gate = (gx: number) => (
    <g transform={`translate(${gx} 0)`}>
      <Flats x={-250} w={240} h={270} fill="#F2A493" />
      <rect x="-4" y="252" width="22" height="120" rx="4" fill="#4A0E14" /><rect x="132" y="252" width="22" height="120" rx="4" fill="#4A0E14" />
      <path d="M18 372v-92M41 372v-98M64 372v-101M87 372v-101M110 372v-98M132 372v-92M18 300h114" stroke="#4A0E14" strokeWidth="6" />
      <circle cx="7" cy="244" r="13" fill="#fff" /><circle cx="143" cy="244" r="13" fill="#fff" />
    </g>
  );
  return (
    <g transform={`translate(${-x} 0)`}>
      {gate(180)}
      <Tree x={420} bloom /><Flats x={500} w={190} h={210} fill="#6FA8DC" />
      <g transform="translate(720 0)"><rect x="0" y="268" width="150" height="104" rx="6" fill="#7B3A93" /><path d="M-12 236h174l-12 44H0z" fill="#fff" /><path d="M17 236h29l-4 44H13zM75 236h29v44H75zM133 236h29l-12 44h-21z" fill="#EA3829" /><rect x="16" y="300" width="118" height="40" rx="4" fill="#F2E8F6" /></g>
      <Tree x={940} s={0.9} />
      {/* Park: starts before the water break at the middle of the walk. */}
      <path d="M1020 372c60-46 170-60 300-58s280 14 340 58z" fill="#1F8344" />
      <Tree x={1100} s={1.25} /><Tree x={1590} s={1.15} bloom />
      <g fill="#4A0E14"><rect x="1190" y="326" width="110" height="10" rx="4" /><rect x="1190" y="300" width="110" height="9" rx="4" /><rect x="1200" y="300" width="8" height="72" /><rect x="1282" y="300" width="8" height="72" /></g>
      <g transform="translate(1470 372)"><path d="M-30 0l6-20h48l6 20z" fill="#0060A6" /><ellipse cy="-20" rx="24" ry="5" fill="#BFE4E0" /></g>
      <Flats x={1740} w={240} h={250} fill="#8CC7BF" /><Tree x={2040} s={0.95} /><Flats x={2110} w={140} h={180} fill="#C99AD6" />
      {gate(2560)}
      <Tree x={2800} bloom /><Flats x={2880} w={240} h={230} fill="#6FA8DC" />
    </g>
  );
}

function Walker({ swing }: { swing: number }) {
  const bob = Math.abs(swing) / 9;
  const leg = (x: number, y: number, len: number, a: number, w: number, c: string) => <path d={`M0 0V${len}`} transform={`translate(${x} ${y}) rotate(${a})`} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return (
    <g transform={`translate(0 ${18 - bob})`} fill="none">
      {/* Partner */}
      {leg(262, 296, 78, -swing, 19, '#2B0D10')}{leg(262, 296, 78, swing, 19, '#3E161B')}
      <rect x="240" y="196" width="46" height="112" rx="22" fill="#EA3829" stroke="none" />
      <circle cx="264" cy="166" r="25" fill="#8A4B32" stroke="none" /><path d="M238 164c-3-26 14-38 30-36 14 2 24 14 21 26-16 2-36-2-51 10z" fill="#2B0D10" stroke="none" />
      <path d="M264 218l34 34 34 2" stroke="#CF2B1A" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" /><circle cx="334" cy="254" r="9" fill="#8A4B32" stroke="none" />
      <path d="M336 256q60 50 128 24" stroke="#fff" strokeWidth="4" />
      {/* Bruno */}
      {leg(396, 316, 40, swing, 13, '#A85F2E')}{leg(456, 316, 40, -swing, 13, '#A85F2E')}
      <path d="M384 296c-22-6-30-22-26-40" transform={`rotate(${swing / 3} 384 296)`} stroke="#C4763F" strokeWidth="11" strokeLinecap="round" />
      <rect x="376" y="278" width="100" height="46" rx="23" fill="#C4763F" stroke="none" />
      {leg(388, 316, 40, -swing, 13, '#C4763F')}{leg(464, 316, 40, swing, 13, '#C4763F')}
      <path d="M452 300l14-44 24 6-4 44z" fill="#C4763F" stroke="none" /><path d="M457 274l30 8" stroke="#EA3829" strokeWidth="9" strokeLinecap="round" />
      <path d="M458 250c0-20 14-30 32-28 16 2 20 12 34 16 9 3 9 17-2 19-14 3-22 11-38 11-18 0-26-6-26-18z" fill="#C4763F" stroke="none" />
      <path d="M464 232c-14 6-16 32-6 44 12-6 16-28 12-42z" fill="#8F4F26" stroke="none" />
      <circle cx="497" cy="238" r="4" fill="#2B0D10" stroke="none" /><circle cx="526" cy="243" r="6" fill="#2B0D10" stroke="none" />
    </g>
  );
}
