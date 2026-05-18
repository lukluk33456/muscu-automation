export function TeeIcon({ color }) {
  return (
    <svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path
        d="M20 25 L5 58 L26 63 L26 108 L74 108 L74 63 L95 58 L80 25 L65 36 Q50 46 35 36 Z"
        fill={color}
        stroke="rgba(255,215,0,0.35)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M35 36 Q50 50 65 36" fill="none" stroke="rgba(255,215,0,0.5)" strokeWidth="1.5" />
      <text x="50" y="84" textAnchor="middle" fill="rgba(255,215,0,0.85)" fontSize="13" fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="1">AG</text>
      <rect x="30" y="78" width="40" height="1.5" fill="#FFD700" opacity="0.6" rx="0.75" />
    </svg>
  );
}

export function HoodieIcon({ color }) {
  return (
    <svg viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path
        d="M35 22 Q50 8 65 22 L80 28 L95 60 L75 65 L75 112 L25 112 L25 65 L5 60 L20 28 Z"
        fill={color}
        stroke="rgba(255,215,0,0.35)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M35 22 Q50 36 65 22" fill={color} stroke="rgba(255,215,0,0.5)" strokeWidth="1.5" />
      <line x1="45" y1="38" x2="43" y2="56" stroke="rgba(255,215,0,0.7)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="55" y1="38" x2="57" y2="56" stroke="rgba(255,215,0,0.7)" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="32" y="75" width="36" height="24" rx="2" fill="rgba(0,0,0,0.3)" stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
      <text x="50" y="68" textAnchor="middle" fill="rgba(255,215,0,0.8)" fontSize="10" fontWeight="900" fontFamily="Inter, sans-serif">AG</text>
    </svg>
  );
}

export function CargoIcon({ color }) {
  return (
    <svg viewBox="0 0 100 145" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="25" y="4" width="50" height="14" rx="2" fill={color} stroke="rgba(255,215,0,0.4)" strokeWidth="1.5" />
      <rect x="25" y="8" width="50" height="5" fill="#FFD700" opacity="0.65" rx="1" />
      <path d="M25 18 L25 132 L50 132 L50 18 Z" fill={color} stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
      <path d="M50 18 L75 18 L75 132 L50 132 Z" fill={color} stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
      <line x1="50" y1="18" x2="50" y2="132" stroke="rgba(255,215,0,0.15)" strokeWidth="0.75" />
      <rect x="14" y="50" width="19" height="24" rx="2" fill="rgba(0,0,0,0.35)" stroke="rgba(255,215,0,0.45)" strokeWidth="1" />
      <line x1="14" y1="57" x2="33" y2="57" stroke="rgba(255,215,0,0.3)" strokeWidth="0.75" />
      <rect x="67" y="50" width="19" height="24" rx="2" fill="rgba(0,0,0,0.35)" stroke="rgba(255,215,0,0.45)" strokeWidth="1" />
      <line x1="67" y1="57" x2="86" y2="57" stroke="rgba(255,215,0,0.3)" strokeWidth="0.75" />
    </svg>
  );
}

export function BomberIcon({ color }) {
  return (
    <svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path
        d="M22 26 L6 52 L22 57 L22 98 L78 98 L78 57 L94 52 L78 26 L64 32 L50 36 L36 32 Z"
        fill={color}
        stroke="rgba(255,215,0,0.35)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M36 32 L50 24 L64 32 L62 42 L50 38 L38 42 Z" fill={color} stroke="rgba(255,215,0,0.5)" strokeWidth="1.2" />
      <line x1="50" y1="38" x2="50" y2="98" stroke="#FFD700" strokeWidth="1.5" opacity="0.75" />
      <rect x="11" y="87" width="11" height="11" rx="3" fill="rgba(0,0,0,0.4)" stroke="rgba(255,215,0,0.5)" strokeWidth="1" />
      <rect x="78" y="87" width="11" height="11" rx="3" fill="rgba(0,0,0,0.4)" stroke="rgba(255,215,0,0.5)" strokeWidth="1" />
      <rect x="22" y="93" width="56" height="5" rx="1" fill="rgba(0,0,0,0.3)" stroke="rgba(255,215,0,0.3)" strokeWidth="1" />
      <rect x="26" y="64" width="18" height="14" rx="2" fill="rgba(0,0,0,0.3)" stroke="rgba(255,215,0,0.4)" strokeWidth="1" />
      <text x="65" y="74" textAnchor="middle" fill="rgba(255,215,0,0.9)" fontSize="10" fontWeight="900" fontFamily="Inter, sans-serif">AG</text>
    </svg>
  );
}

export function CapIcon({ color }) {
  return (
    <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path d="M20 62 Q60 78 100 62 L92 72 Q60 88 28 72 Z" fill={color} stroke="rgba(255,215,0,0.4)" strokeWidth="1.5" />
      <path d="M22 62 Q22 18 60 14 Q98 18 98 62 Z" fill={color} stroke="rgba(255,215,0,0.35)" strokeWidth="1.5" />
      <path d="M60 14 Q66 36 68 60" fill="none" stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
      <text x="50" y="52" textAnchor="middle" fill="rgba(255,215,0,0.9)" fontSize="20" fontWeight="900" fontFamily="Inter, sans-serif">A</text>
      <rect x="40" y="47" width="20" height="2" fill="#FFD700" opacity="0.8" rx="1" />
      <rect x="56" y="62" width="22" height="6" rx="3" fill="rgba(0,0,0,0.4)" stroke="rgba(255,215,0,0.5)" strokeWidth="1" />
    </svg>
  );
}

export function OutfitIcon({ color }) {
  return (
    <svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path
        d="M26 15 L14 36 L28 40 L28 66 L72 66 L72 40 L86 36 L74 15 L62 24 Q50 32 38 24 Z"
        fill={color}
        stroke="rgba(255,215,0,0.35)"
        strokeWidth="1.2"
      />
      <path d="M38 24 Q50 36 62 24" fill="none" stroke="rgba(255,215,0,0.5)" strokeWidth="1.2" />
      <text x="50" y="55" textAnchor="middle" fill="rgba(255,215,0,0.8)" fontSize="10" fontWeight="900" fontFamily="Inter, sans-serif">AG</text>
      <rect x="28" y="69" width="44" height="10" rx="2" fill={color} stroke="rgba(255,215,0,0.4)" strokeWidth="1" />
      <rect x="28" y="72" width="44" height="4" fill="#FFD700" opacity="0.55" rx="1" />
      <path d="M28 79 L28 145 L50 145 L50 79 Z" fill={color} stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
      <path d="M50 79 L72 79 L72 145 L50 145 Z" fill={color} stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
      <line x1="50" y1="79" x2="50" y2="145" stroke="rgba(255,215,0,0.12)" strokeWidth="0.75" />
    </svg>
  );
}

export function TracksuitIcon({ color }) {
  return (
    <svg viewBox="0 0 100 155" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path
        d="M24 20 L8 48 L24 52 L24 82 L76 82 L76 52 L92 48 L76 20 L63 26 L50 30 L37 26 Z"
        fill={color}
        stroke="rgba(255,215,0,0.35)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="50" y1="30" x2="50" y2="82" stroke="#FFD700" strokeWidth="1.5" opacity="0.7" />
      <line x1="24" y1="36" x2="8" y2="36" stroke="#FFD700" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      <line x1="76" y1="36" x2="92" y2="36" stroke="#FFD700" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      <rect x="28" y="85" width="44" height="10" rx="2" fill={color} stroke="rgba(255,215,0,0.4)" strokeWidth="1" />
      <path d="M28 95 L28 152 L50 152 L50 95 Z" fill={color} stroke="rgba(255,215,0,0.2)" strokeWidth="1" />
      <path d="M50 95 L72 95 L72 152 L50 152 Z" fill={color} stroke="rgba(255,215,0,0.2)" strokeWidth="1" />
      <line x1="26" y1="95" x2="26" y2="152" stroke="#FFD700" strokeWidth="1.5" opacity="0.55" />
      <line x1="74" y1="95" x2="74" y2="152" stroke="#FFD700" strokeWidth="1.5" opacity="0.55" />
    </svg>
  );
}

export function ShortsIcon({ color }) {
  return (
    <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="18" y="4" width="64" height="14" rx="3" fill={color} stroke="rgba(255,215,0,0.45)" strokeWidth="1.5" />
      <rect x="18" y="7" width="64" height="5" fill="#FFD700" opacity="0.55" rx="1" />
      <line x1="42" y1="18" x2="39" y2="28" stroke="#FFD700" strokeWidth="1.5" opacity="0.7" strokeLinecap="round" />
      <line x1="58" y1="18" x2="61" y2="28" stroke="#FFD700" strokeWidth="1.5" opacity="0.7" strokeLinecap="round" />
      <path d="M18 18 L18 82 L50 82 L50 18 Z" fill={color} stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
      <path d="M50 18 L82 18 L82 82 L50 82 Z" fill={color} stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
      <line x1="50" y1="18" x2="50" y2="82" stroke="rgba(255,215,0,0.15)" strokeWidth="0.75" />
      <text x="50" y="60" textAnchor="middle" fill="rgba(255,215,0,0.75)" fontSize="8" fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="1.5">GLORY</text>
    </svg>
  );
}

export function getProductIcon(category, color) {
  const iconColor = color === '#FFD700' ? '#c8a800' : color === '#F5F5F5' ? '#e0e0e0' : color;
  switch (category) {
    case 'T-Shirt':       return <TeeIcon color={iconColor} />;
    case 'Hoodie':        return <HoodieIcon color={iconColor} />;
    case 'Cargo Pants':   return <CargoIcon color={iconColor} />;
    case 'Bomber Jacket': return <BomberIcon color={iconColor} />;
    case 'Cap':           return <CapIcon color={iconColor} />;
    case 'Co-ord Set':    return <OutfitIcon color={iconColor} />;
    case 'Tracksuit':     return <TracksuitIcon color={iconColor} />;
    case 'Shorts':        return <ShortsIcon color={iconColor} />;
    default:              return <TeeIcon color={iconColor} />;
  }
}
