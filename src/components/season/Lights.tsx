import { isNewYearSeason } from '@/lib/season';

const BULBS = [[20, 15, '#FF5A3C'], [60, 25, '#FFFFFF'], [100, 29, '#7FA6F2'], [140, 29, '#FF9B7D'], [180, 25, '#FFFFFF'], [220, 15, '#7FA6F2']] as const;

/** A string of party lights hanging under the header, on every page. */
export default function Lights() {
  if (!isNewYearSeason()) return null;
  return (
    <div aria-hidden className="pointer-events-none relative z-30 h-0 w-full">
      <svg className="absolute inset-x-0 top-0 h-11 w-full" preserveAspectRatio="xMinYMin slice">
        <defs>
          <pattern id="ny-lights" width="240" height="44" patternUnits="userSpaceOnUse">
            <path d="M0 0Q120 44 240 0" fill="none" stroke="#7A80A0" strokeWidth="1.5" />
            {BULBS.map(([x, y, c], i) => (
              <g key={x} className={i % 2 ? 'bulb bulb-late' : 'bulb'}>
                <rect x={x - 2.5} y={y - 6} width="5" height="5" fill="#4C5174" />
                <path d={`M${x} ${y - 1}c5 0 6 5 4.500 8.500S${x + 1.5} ${y + 12} ${x} ${y + 13}c-1.500-1-3-2-4.500-5.500S${x - 5} ${y - 1} ${x} ${y - 1}Z`} fill={c} stroke="#1B1F45" strokeWidth="1" />
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="44" fill="url(#ny-lights)" />
      </svg>
    </div>
  );
}
