import React from 'react';

interface DiagramProps {
  variant: 'climate' | 'commerce' | 'leadership';
}

export const CourseDiagramCover: React.FC<DiagramProps> = ({ variant }) => {
  if (variant === 'climate') {
    return (
      <div className="w-full h-full bg-slate-900 flex items-center justify-center p-6 select-none overflow-hidden">
        <svg viewBox="0 0 320 240" className="w-full h-full max-h-48" role="img" aria-label="Carbon accounting flow diagram">
          <defs>
            <pattern id="grid-climate" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="240" fill="url(#grid-climate)" />
          <circle cx="80" cy="120" r="38" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="80" cy="120" r="24" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
          <text x="80" y="124" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="IBM Plex Mono, monospace">SCOPE 1-2</text>

          <path d="M 122 120 L 188 120" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="188,116 196,120 188,124" fill="#94A3B8" />

          <rect x="198" y="64" width="92" height="44" rx="4" fill="rgba(30,64,175,0.28)" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="244" y="90" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">SCOPE 3 AUDIT</text>

          <rect x="198" y="132" width="92" height="44" rx="4" fill="rgba(5,150,105,0.2)" stroke="#34D399" strokeWidth="1.5" />
          <text x="244" y="158" textAnchor="middle" fill="#ECFDF5" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">NET ZERO BOND</text>

          <path d="M 156 120 L 156 86 L 196 86" fill="none" stroke="#60A5FA" strokeWidth="1.2" />
          <path d="M 156 120 L 156 154 L 196 154" fill="none" stroke="#34D399" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  if (variant === 'commerce') {
    return (
      <div className="w-full h-full bg-slate-900 flex items-center justify-center p-6 select-none overflow-hidden">
        <svg viewBox="0 0 320 240" className="w-full h-full max-h-48" role="img" aria-label="Headless commerce webhook architecture">
          <defs>
            <pattern id="grid-commerce" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="240" fill="url(#grid-commerce)" />
          <rect x="28" y="48" width="96" height="52" rx="4" fill="rgba(255,255,255,0.06)" stroke="#94A3B8" strokeWidth="1.4" />
          <text x="76" y="71" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="IBM Plex Mono, monospace">SHOPIFY / WP</text>
          <text x="76" y="86" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="IBM Plex Mono, monospace">STOREFRONT</text>

          <rect x="28" y="140" width="96" height="52" rx="4" fill="rgba(29,78,216,0.22)" stroke="#60A5FA" strokeWidth="1.4" />
          <text x="76" y="163" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="IBM Plex Mono, monospace">HMAC WEBHOOK</text>
          <text x="76" y="178" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="IBM Plex Mono, monospace">ENTITLEMENT</text>

          <path d="M 76 100 L 76 138" stroke="#60A5FA" strokeWidth="1.5" />
          <path d="M 124 166 L 194 120" stroke="#34D399" strokeWidth="1.5" />

          <rect x="196" y="76" width="96" height="88" rx="4" fill="rgba(15,23,42,0.8)" stroke="#34D399" strokeWidth="1.5" />
          <text x="244" y="110" textAnchor="middle" fill="#ECFDF5" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">LMS PLAYER</text>
          <text x="244" y="128" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontFamily="IBM Plex Mono, monospace">+ CREDENTIAL</text>
          <line x1="214" y1="142" x2="274" y2="142" stroke="rgba(110,231,183,0.4)" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-900 flex items-center justify-center p-6 select-none overflow-hidden">
      <svg viewBox="0 0 320 240" className="w-full h-full max-h-48" role="img" aria-label="Global asynchronous leadership topology">
        <defs>
          <pattern id="grid-lead" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="320" height="240" fill="url(#grid-lead)" />
        <ellipse cx="160" cy="120" rx="108" ry="58" fill="none" stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" />
        <ellipse cx="160" cy="120" rx="56" ry="58" fill="none" stroke="rgba(96,165,250,0.45)" strokeWidth="1.2" />
        <line x1="52" y1="120" x2="268" y2="120" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
        <circle cx="88" cy="96" r="5" fill="#60A5FA" />
        <text x="88" y="84" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="IBM Plex Mono, monospace">LON UTC+0</text>
        <circle cx="160" cy="120" r="6" fill="#34D399" />
        <text x="160" y="140" textAnchor="middle" fill="#ECFDF5" fontSize="9" fontFamily="IBM Plex Mono, monospace">SGP UTC+8</text>
        <circle cx="232" cy="96" r="5" fill="#60A5FA" />
        <text x="232" y="84" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="IBM Plex Mono, monospace">TYO UTC+9</text>
      </svg>
    </div>
  );
};

export const AcademySealSvg: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Meridian Academy Official Seal">
    <circle cx="50" cy="50" r="46" fill="none" stroke="#1E40AF" strokeWidth="2" />
    <circle cx="50" cy="50" r="40" fill="none" stroke="#1E40AF" strokeWidth="0.75" strokeDasharray="2 2" />
    <circle cx="50" cy="50" r="28" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.2" />
    <path d="M50 28 L64 46 L50 72 L36 46 Z" fill="none" stroke="#1E40AF" strokeWidth="1.6" />
    <circle cx="50" cy="46" r="4.5" fill="#1E40AF" />
    <text x="50" y="18" textAnchor="middle" fill="#1E3A8A" fontSize="6.5" fontWeight="700" letterSpacing="1.4">
      MERIDIAN
    </text>
    <text x="50" y="87" textAnchor="middle" fill="#1E3A8A" fontSize="6" fontWeight="600" letterSpacing="1.2">
      VERIFIED
    </text>
  </svg>
);
