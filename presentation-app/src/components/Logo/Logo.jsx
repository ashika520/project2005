function Logo() {
  return (
    <svg
      width="280"
      height="80"
      viewBox="0 0 280 80"
      xmlns="http://www.w3.org/2000/svg"
      className="flex items-center"
    >
      <defs>
        {/* Vibrant gradients */}
        <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff4757" />
          <stop offset="100%" stopColor="#ff6348" />
        </linearGradient>

        <linearGradient id="yellowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffd700" />
          <stop offset="100%" stopColor="#ffed4e" />
        </linearGradient>

        <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0066ff" />
          <stop offset="100%" stopColor="#2684ff" />
        </linearGradient>

        <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9d4edd" />
          <stop offset="100%" stopColor="#c77dff" />
        </linearGradient>

        {/* Drop shadow */}
        <filter id="shadow">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Colorful deck cards */}
      <g filter="url(#shadow)">
        {/* Back card - Red */}
        <rect x="12" y="28" width="24" height="32" rx="4" fill="url(#redGrad)" stroke="#ff2e3e" strokeWidth="2" />
        {/* Red card accent lines */}
        <line x1="17" y1="35" x2="31" y2="35" stroke="white" strokeWidth="2" opacity="0.8" strokeLinecap="round" />
        <line x1="17" y1="42" x2="31" y2="42" stroke="white" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />

        {/* Middle card - Yellow */}
        <rect x="20" y="20" width="24" height="32" rx="4" fill="url(#yellowGrad)" stroke="#ffb700" strokeWidth="2" />
        {/* Yellow card accent lines */}
        <line x1="25" y1="27" x2="39" y2="27" stroke="white" strokeWidth="2" opacity="0.8" strokeLinecap="round" />
        <line x1="25" y1="34" x2="39" y2="34" stroke="white" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />

        {/* Front card - Blue */}
        <rect x="28" y="12" width="24" height="32" rx="4" fill="url(#blueGrad)" stroke="#0052cc" strokeWidth="2.5" />
        {/* Blue card accent lines */}
        <line x1="33" y1="19" x2="47" y2="19" stroke="white" strokeWidth="2.5" opacity="0.9" strokeLinecap="round" />
        <line x1="33" y1="26" x2="47" y2="26" stroke="white" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
        <line x1="33" y1="33" x2="42" y2="33" stroke="white" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      </g>

      {/* Play button - Purple */}
      <g transform="translate(75, 40)" filter="url(#shadow)">
        {/* Outer circle */}
        <circle cx="0" cy="0" r="12" fill="url(#purpleGrad)" stroke="#7a2d8e" strokeWidth="2" />
        {/* Inner white play triangle */}
        <polygon points="0,-6 9,0 0,6" fill="white" />
      </g>

      {/* Main text - DIGANCODECK */}
      <text
        x="105"
        y="45"
        fontFamily="'Inter', 'Arial', sans-serif"
        fontSize="28"
        fontWeight="900"
        fill="#ffffff"
        letterSpacing="1.2"
        style={{
          textShadow: '0 3px 10px rgba(0,0,0,0.3), 0 0 20px rgba(157,78,221,0.4)'
        }}
      >
        DIGANCODECK
      </text>

      {/* Tagline */}
      <text
        x="105"
        y="65"
        fontFamily="'Inter', 'Arial', sans-serif"
        fontSize="12"
        fontWeight="600"
        fill="#e0e0e0"
        letterSpacing="0.5"
      >
        ✨ Stunning Presentations
      </text>

      {/* Colored accent dots */}
      <circle cx="260" cy="28" r="5" fill="url(#redGrad)" opacity="0.8" />
      <circle cx="270" cy="32" r="4" fill="url(#yellowGrad)" opacity="0.8" />
      <circle cx="275" cy="42" r="3.5" fill="url(#blueGrad)" opacity="0.8" />
    </svg>
  );
}

export default Logo;

