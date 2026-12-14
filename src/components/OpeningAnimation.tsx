/**
 * Opening animation, played once each time the site (or the Android app, which opens the site)
 * loads or is refreshed. A soft Petixa paw pokes down through the top of the screen, which
 * stretches like a sheet, gives a little boop, then springs back up out of sight.
 *
 * Pure CSS and inline SVG: no script, no image download, nothing waits on it, and it never
 * takes clicks. It lives in the root layout, so moving between pages inside the site does not
 * replay it. People who ask their device for reduced motion never see it.
 */
const css = `
.pxi{position:fixed;left:50%;top:0;z-index:80;width:clamp(210px,62vw,300px);margin-left:calc(clamp(210px,62vw,300px)/-2);pointer-events:none;animation:pxi-done 0s linear 2.05s forwards}
.pxi svg{display:block;width:100%;height:auto;overflow:hidden}
.pxi-sheet{transform-box:view-box;transform-origin:150px 0;transform:scaleY(0);animation:pxi-sheet 1.75s cubic-bezier(.3,.7,.3,1) .15s both}
.pxi-paw{transform-box:view-box;transform-origin:150px 150px;transform:translateY(-300px);animation:pxi-paw 1.75s cubic-bezier(.3,.7,.3,1) .15s both}
.pxi-wr{opacity:0;animation:pxi-wr 1.75s ease .15s both}
.pxi-sp{transform-box:fill-box;transform-origin:center;opacity:0;animation:pxi-sp 1.75s ease .15s both}
.pxi-sp+.pxi-sp{animation-delay:.2s}.pxi-sp+.pxi-sp+.pxi-sp{animation-delay:.25s}
@keyframes pxi-paw{0%{transform:translateY(-300px)}30%{transform:translateY(10px)}38%{transform:translateY(-4px)}45%{transform:translateY(5px) scale(1.06,.93)}53%{transform:translateY(0) scale(1)}62%{transform:translateY(0)}76%{transform:translateY(-300px)}100%{transform:translateY(-300px)}}
@keyframes pxi-sheet{0%{transform:scaleY(0)}30%{transform:scaleY(1.07)}38%{transform:scaleY(.96)}45%{transform:scaleY(1.04)}62%{transform:scaleY(1)}72%{transform:scaleY(.05)}80%{transform:scaleY(.22)}88%{transform:scaleY(.02)}94%{transform:scaleY(.07)}100%{transform:scaleY(0)}}
@keyframes pxi-wr{0%,28%{opacity:0}44%{opacity:1}62%{opacity:.8}70%,100%{opacity:0}}
@keyframes pxi-sp{0%,42%{opacity:0;transform:scale(0)}52%{opacity:1;transform:scale(1.15)}68%,100%{opacity:0;transform:scale(.5)}}
@keyframes pxi-done{to{visibility:hidden;opacity:0}}
@media (prefers-reduced-motion:reduce){.pxi{display:none}}
@media print{.pxi{display:none}}
`;

export default function OpeningAnimation() {
  return (
    <div className="pxi" aria-hidden>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <svg viewBox="0 0 300 230" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pxi-arm" x1="0" x2="1">
            <stop offset="0" stopColor="#E47D70" />
            <stop offset=".42" stopColor="#F7BDB3" />
            <stop offset=".7" stopColor="#F0A195" />
            <stop offset="1" stopColor="#D9685B" />
          </linearGradient>
          <radialGradient id="pxi-toe" cx=".4" cy=".35" r=".75">
            <stop offset="0" stopColor="#FAD0C8" />
            <stop offset=".6" stopColor="#EE9C90" />
            <stop offset="1" stopColor="#D9685B" />
          </radialGradient>
          <radialGradient id="pxi-bean" cx=".4" cy=".35" r=".8">
            <stop offset="0" stopColor="#F07A6C" />
            <stop offset="1" stopColor="#CF2B1A" />
          </radialGradient>
          <linearGradient id="pxi-sh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#FCEDE9" />
          </linearGradient>
          <filter id="pxi-soft" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#78281E" floodOpacity=".22" />
          </filter>
        </defs>

        {/* The top of the screen, stretched into a soft bump by the paw. */}
        <g className="pxi-sheet" filter="url(#pxi-soft)">
          <path d="M-20 0H320C262 0 236 168 150 168C64 168 38 0 -20 0Z" fill="url(#pxi-sh)" />
        </g>

        {/* Creases in the stretched sheet. */}
        <g className="pxi-wr" stroke="#C9776B" strokeOpacity=".32" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M96 118Q74 84 60 40" />
          <path d="M204 118Q226 84 240 40" />
          <path d="M108 140Q82 122 58 112" />
          <path d="M192 140Q218 122 242 112" />
          <path d="M120 156Q104 150 88 152" />
          <path d="M180 156Q196 150 212 152" />
        </g>

        {/* The paw: a soft, rounded leg with toe beans, reaching down from above the screen. */}
        <g className="pxi-paw" filter="url(#pxi-soft)">
          <rect x="112" y="-320" width="76" height="430" rx="38" fill="url(#pxi-arm)" />
          <ellipse cx="150" cy="112" rx="44" ry="36" fill="url(#pxi-arm)" />
          <circle cx="117" cy="140" r="14" fill="url(#pxi-toe)" />
          <circle cx="138" cy="150" r="15" fill="url(#pxi-toe)" />
          <circle cx="162" cy="150" r="15" fill="url(#pxi-toe)" />
          <circle cx="183" cy="140" r="14" fill="url(#pxi-toe)" />
          <path d="M150 98C136 98 128 108 128 117C128 125 136 128 150 128C164 128 172 125 172 117C172 108 164 98 150 98Z" fill="url(#pxi-bean)" />
          <ellipse cx="118" cy="142" rx="6" ry="5" fill="url(#pxi-bean)" />
          <ellipse cx="138" cy="153" rx="6.5" ry="5.5" fill="url(#pxi-bean)" />
          <ellipse cx="162" cy="153" rx="6.5" ry="5.5" fill="url(#pxi-bean)" />
          <ellipse cx="182" cy="142" rx="6" ry="5" fill="url(#pxi-bean)" />
          <ellipse cx="139" cy="60" rx="7" ry="30" fill="#FFFFFF" opacity=".28" />
        </g>

        {/* Little sparkles at the boop. */}
        <g fill="#CF2B1A">
          <path className="pxi-sp" d="M66 150l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
          <path className="pxi-sp" d="M236 146l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" />
          <path className="pxi-sp" d="M150 190l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fillOpacity=".7" />
        </g>
      </svg>
    </div>
  );
}
