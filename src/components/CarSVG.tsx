export default function CarSVG() {
  return (
    <svg
      className="car-svg"
      viewBox="0 0 960 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Luxury Car"
    >
      {/* ── Shadow / Ground ── */}
      <ellipse cx="480" cy="355" rx="380" ry="18" fill="rgba(201,169,110,0.07)" />

      {/* ── Body ── */}
      <path
        d="M100 260 Q110 200 180 180 Q260 158 360 148 Q420 142 480 140 Q540 142 600 148 Q700 158 780 180 Q850 200 860 260 L870 285 Q870 300 855 305 L105 305 Q90 300 90 285 Z"
        fill="#1a1a1a"
        stroke="#333"
        strokeWidth="1.5"
      />

      {/* ── Roof / Cabin ── */}
      <path
        d="M270 180 Q310 130 380 115 Q430 106 480 105 Q530 106 580 115 Q650 130 690 180 Z"
        fill="#141414"
        stroke="#2a2a2a"
        strokeWidth="1.5"
      />

      {/* ── Windshield (front) ── */}
      <path
        d="M570 180 Q615 140 680 138 Q700 155 690 180 Z"
        fill="rgba(160,210,255,0.08)"
        stroke="rgba(201,169,110,0.3)"
        strokeWidth="1"
      />

      {/* ── Rear windshield ── */}
      <path
        d="M280 180 Q310 152 345 138 Q280 150 268 180 Z"
        fill="rgba(160,210,255,0.08)"
        stroke="rgba(201,169,110,0.3)"
        strokeWidth="1"
      />

      {/* ── Side windows ── */}
      <path
        d="M355 180 Q370 130 420 118 Q460 112 490 113 L490 180 Z"
        fill="rgba(160,210,255,0.06)"
        stroke="rgba(201,169,110,0.2)"
        strokeWidth="1"
      />
      <path
        d="M510 113 Q540 112 580 118 Q610 130 625 180 L510 180 Z"
        fill="rgba(160,210,255,0.06)"
        stroke="rgba(201,169,110,0.2)"
        strokeWidth="1"
      />

      {/* ── Door pillar ── */}
      <line x1="493" y1="113" x2="493" y2="180" stroke="rgba(201,169,110,0.25)" strokeWidth="2" />

      {/* ── Body highlight (top edge) ── */}
      <path
        d="M140 255 Q300 235 480 232 Q660 235 820 255"
        stroke="rgba(201,169,110,0.2)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* ── Gold body line ── */}
      <path
        d="M105 275 Q300 268 480 267 Q660 268 855 275"
        stroke="#c9a96e"
        strokeWidth="1.2"
        fill="none"
        opacity="0.6"
      />

      {/* ── Headlight (left/front from viewer) ── */}
      <path
        d="M820 220 Q855 225 860 245 L855 255 Q830 250 815 240 Z"
        fill="rgba(255,240,180,0.2)"
        stroke="#c9a96e"
        strokeWidth="1"
      />
      {/* Headlight glow */}
      <ellipse cx="848" cy="240" rx="18" ry="8" fill="rgba(255,230,120,0.12)" />

      {/* ── DRL strip front ── */}
      <path
        d="M810 232 Q842 230 858 238"
        stroke="rgba(255,230,120,0.55)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* ── Taillight (right from viewer) ── */}
      <path
        d="M100 220 Q96 232 98 250 L115 255 Q125 245 118 228 Z"
        fill="rgba(220,60,60,0.15)"
        stroke="rgba(220,80,80,0.5)"
        strokeWidth="1"
      />
      {/* Taillight strip */}
      <path
        d="M100 230 Q102 244 105 252"
        stroke="rgba(220,80,80,0.7)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* ── Front bumper detail ── */}
      <path
        d="M770 295 Q830 292 865 285 L860 308 Q820 312 765 310 Z"
        fill="#111"
        stroke="#2a2a2a"
        strokeWidth="1"
      />
      {/* Grille */}
      <path
        d="M800 285 Q835 282 858 272 Q850 285 840 290 Q820 293 800 293 Z"
        fill="#0d0d0d"
        stroke="rgba(201,169,110,0.3)"
        strokeWidth="1"
      />
      {[795, 810, 825, 840].map((x, i) => (
        <line key={i} x1={x} y1="275" x2={x - 5} y2="291" stroke="rgba(201,169,110,0.25)" strokeWidth="1" />
      ))}

      {/* ── Rear bumper ── */}
      <path
        d="M95 285 Q130 292 195 295 L190 310 Q140 312 100 308 Z"
        fill="#111"
        stroke="#2a2a2a"
        strokeWidth="1"
      />

      {/* ── Exhaust pipes ── */}
      <ellipse cx="138" cy="308" rx="7" ry="4" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
      <ellipse cx="155" cy="308" rx="7" ry="4" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
      <ellipse cx="138" cy="308" rx="3" ry="1.5" fill="#0a0a0a" />
      <ellipse cx="155" cy="308" rx="3" ry="1.5" fill="#0a0a0a" />

      {/* ── Wheel arches ── */}
      <path
        d="M160 305 Q175 265 225 255 Q275 245 315 255 Q365 265 375 305 Z"
        fill="#0d0d0d"
        stroke="#222"
        strokeWidth="1.5"
      />
      <path
        d="M580 305 Q595 265 645 255 Q695 245 735 255 Q785 265 795 305 Z"
        fill="#0d0d0d"
        stroke="#222"
        strokeWidth="1.5"
      />

      {/* ── Rear Wheel ── */}
      <circle cx="268" cy="318" r="52" fill="#111" stroke="#2a2a2a" strokeWidth="2" />
      <circle cx="268" cy="318" r="44" fill="#0d0d0d" stroke="#c9a96e" strokeWidth="1" opacity="0.7" />
      <circle cx="268" cy="318" r="34" fill="#111" stroke="#222" strokeWidth="1" />
      {/* Spokes */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={268 + 10 * Math.cos(rad)}
            y1={318 + 10 * Math.sin(rad)}
            x2={268 + 33 * Math.cos(rad)}
            y2={318 + 33 * Math.sin(rad)}
            stroke="rgba(201,169,110,0.5)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="268" cy="318" r="10" fill="#1a1a1a" stroke="#c9a96e" strokeWidth="1.5" opacity="0.8" />
      <circle cx="268" cy="318" r="4" fill="#c9a96e" opacity="0.6" />

      {/* ── Front Wheel ── */}
      <circle cx="688" cy="318" r="52" fill="#111" stroke="#2a2a2a" strokeWidth="2" />
      <circle cx="688" cy="318" r="44" fill="#0d0d0d" stroke="#c9a96e" strokeWidth="1" opacity="0.7" />
      <circle cx="688" cy="318" r="34" fill="#111" stroke="#222" strokeWidth="1" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={688 + 10 * Math.cos(rad)}
            y1={318 + 10 * Math.sin(rad)}
            x2={688 + 33 * Math.cos(rad)}
            y2={318 + 33 * Math.sin(rad)}
            stroke="rgba(201,169,110,0.5)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="688" cy="318" r="10" fill="#1a1a1a" stroke="#c9a96e" strokeWidth="1.5" opacity="0.8" />
      <circle cx="688" cy="318" r="4" fill="#c9a96e" opacity="0.6" />

      {/* ── Logo badge ── */}
      <ellipse cx="480" cy="185" rx="14" ry="8" fill="#1a1a1a" stroke="#c9a96e" strokeWidth="1" opacity="0.7" />
      <text x="480" y="188" textAnchor="middle" fontSize="6" fill="#c9a96e" fontFamily="Arial" letterSpacing="1" opacity="0.8">IF</text>

      {/* ── Side door handle ── */}
      <rect x="460" y="228" width="26" height="5" rx="2.5" fill="#2a2a2a" stroke="rgba(201,169,110,0.3)" strokeWidth="0.8" />
    </svg>
  );
}
