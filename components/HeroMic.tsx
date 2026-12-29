/** Halftone studio microphone + waveform, pure inline SVG (no external image). */
const BARS = [38, 62, 90, 55, 120, 80, 150, 100, 175, 130, 195, 145, 210, 160, 225, 175, 235, 185, 220, 165, 200, 150, 180, 125, 155, 105, 130, 85, 105, 65, 80, 45];

export default function HeroMic() {
  return (
    <svg className="hero-mic" viewBox="0 0 640 640" role="img" aria-label="Studio microphone illustration" preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id="halftone" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="#f2efe9" />
        </pattern>
        <pattern id="halftone-fine" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#8a8a8a" />
        </pattern>
        <linearGradient id="mic-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a3a3a" />
          <stop offset=".35" stopColor="#161616" />
          <stop offset=".62" stopColor="#4d4d4d" />
          <stop offset="1" stopColor="#101010" />
        </linearGradient>
        <radialGradient id="hero-glow" cx=".62" cy=".42" r=".55">
          <stop offset="0" stopColor="#f2efe9" stopOpacity=".14" />
          <stop offset="1" stopColor="#f2efe9" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="640" fill="url(#hero-glow)" />

      {/* vertical waveform bars behind the mic */}
      <g fill="#f2efe9" opacity=".28">
        {BARS.map((h, i) => (
          <rect key={i} x={18 + i * 19.5} y={320 - h} width="7" height={h * 2} rx="3.5" />
        ))}
      </g>
      <g fill="#f2efe9" opacity=".1">
        {BARS.map((h, i) => (
          <rect key={i} x={27 + i * 19.5} y={320 - h * 0.72} width="3" height={h * 1.44} rx="1.5" />
        ))}
      </g>

      {/* shock-mount ring */}
      <circle cx="360" cy="285" r="168" fill="none" stroke="#f2efe9" strokeWidth="5" opacity=".85" />
      <circle cx="360" cy="285" r="150" fill="none" stroke="#8a8a8a" strokeWidth="2" strokeDasharray="3 7" />
      {/* elastic cords */}
      <g stroke="#8a8a8a" strokeWidth="2.5">
        <path d="M232 185 L300 235 M488 185 L420 235 M232 390 L300 345 M488 390 L420 345" />
      </g>
      {/* side knobs */}
      <g fill="url(#mic-shade)" stroke="#f2efe9" strokeWidth="3">
        <circle cx="188" cy="285" r="24" />
        <circle cx="532" cy="285" r="24" />
      </g>
      <g stroke="#8a8a8a" strokeWidth="3">
        <path d="M176 272 l24 26 M200 272 l-24 26 M520 272 l24 26 M544 272 l-24 26" />
      </g>

      {/* mic body */}
      <path d="M292 118 a68 68 0 0 1 136 0 v215 a68 68 0 0 1 -136 0 z" fill="url(#mic-shade)" stroke="#f2efe9" strokeWidth="4" />
      <path d="M292 118 a68 68 0 0 1 136 0 v215 a68 68 0 0 1 -136 0 z" fill="url(#halftone)" opacity=".34" />
      {/* grille bands */}
      <g stroke="#f2efe9" strokeWidth="2" opacity=".55">
        {[150, 178, 206, 234, 262].map((y) => (
          <path key={y} d={`M294 ${y} h132`} />
        ))}
      </g>
      <g stroke="#8a8a8a" strokeWidth="1.6" opacity=".7">
        {[318, 344, 370, 396].map((x) => (
          <path key={x} d={`M${x} 66 v300`} />
        ))}
      </g>
      {/* highlight */}
      <path d="M322 92 v268" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity=".22" />
      {/* centre badge */}
      <circle cx="360" cy="252" r="17" fill="#0a0a0a" stroke="#f2efe9" strokeWidth="3" />
      <circle cx="360" cy="252" r="5" fill="#f2efe9" />
      {/* lower body + switch */}
      <path d="M306 398 h108 l-10 74 h-88 z" fill="url(#mic-shade)" stroke="#f2efe9" strokeWidth="4" />
      <path d="M306 398 h108 l-10 74 h-88 z" fill="url(#halftone-fine)" opacity=".5" />
      <rect x="348" y="420" width="24" height="34" rx="5" fill="#0a0a0a" stroke="#f2efe9" strokeWidth="2.5" />

      {/* yoke + stand */}
      <path d="M250 430 q110 78 220 0" fill="none" stroke="#f2efe9" strokeWidth="7" strokeLinecap="round" />
      <path d="M360 478 v96" stroke="#f2efe9" strokeWidth="9" strokeLinecap="round" />
      <path d="M360 574 l-92 44 M360 574 l92 44 M360 574 v50" stroke="#f2efe9" strokeWidth="8" strokeLinecap="round" />
      {/* cable sweep */}
      <path d="M404 462 q120 40 96 128 q-16 58 -96 44" fill="none" stroke="#8a8a8a" strokeWidth="4" opacity=".8" />
    </svg>
  );
}
