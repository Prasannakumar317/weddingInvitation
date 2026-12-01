import React from 'react';

interface OrnamentProps {
  className?: string;
}

export const MandalaWatermark: React.FC<OrnamentProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <g stroke="currentColor" strokeWidth="0.9">
      <circle cx="200" cy="200" r="188" strokeDasharray="4 6" opacity="0.5" />
      <circle cx="200" cy="200" r="165" opacity="0.65" />
      <circle cx="200" cy="200" r="130" strokeDasharray="2 4" opacity="0.55" />
      <circle cx="200" cy="200" r="95" opacity="0.7" />
      <circle cx="200" cy="200" r="52" opacity="0.6" />
      <circle cx="200" cy="200" r="18" opacity="0.8" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 35 C215 70, 215 95, 200 105 C185 95, 185 70, 200 35 Z"
              opacity="0.5"
            />
            <path
              d="M200 105 C210 130, 210 142, 200 148 C190 142, 190 130, 200 105 Z"
              opacity="0.65"
            />
            <circle cx="200" cy="22" r="3" fill="currentColor" opacity="0.5" />
          </g>
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8 + 22.5;
        return (
          <g key={`inner-${i}`} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 148 C207 166, 207 176, 200 182 C193 176, 193 166, 200 148 Z"
              opacity="0.75"
            />
          </g>
        );
      })}
    </g>
  </svg>
);

export const RoyalDivider: React.FC<{
  className?: string;
  tone?: 'gold' | 'burgundy';
}> = ({ className = '', tone = 'gold' }) => {
  const stroke = tone === 'gold' ? '#D4AF37' : '#650F29';
  return (
    <div
      className={`flex items-center justify-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-14 sm:w-24 opacity-65"
        style={{
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
      />
      <svg viewBox="0 0 120 32" className="w-24 sm:w-28 h-7" fill="none">
        <path
          d="M6 16 H38 M82 16 H114"
          stroke={stroke}
          strokeWidth="1.2"
          opacity="0.75"
        />
        <path
          d="M60 4 C64 11, 69 13, 74 16 C69 19, 64 21, 60 28 C56 21, 51 19, 46 16 C51 13, 56 11, 60 4 Z"
          stroke={stroke}
          strokeWidth="1.3"
          fill={stroke}
          fillOpacity="0.14"
        />
        <circle cx="60" cy="16" r="3.2" fill={stroke} />
        <circle cx="38" cy="16" r="2" fill={stroke} opacity="0.8" />
        <circle cx="82" cy="16" r="2" fill={stroke} opacity="0.8" />
        <path
          d="M44 10 C40 12, 38 14, 38 16 C38 18, 40 20, 44 22"
          stroke={stroke}
          strokeWidth="1.1"
          opacity="0.65"
        />
        <path
          d="M76 10 C80 12, 82 14, 82 16 C82 18, 80 20, 76 22"
          stroke={stroke}
          strokeWidth="1.1"
          opacity="0.65"
        />
      </svg>
      <span
        className="h-px w-14 sm:w-24 opacity-65"
        style={{
          background: `linear-gradient(270deg, transparent, ${stroke})`,
        }}
      />
    </div>
  );
};

export const HangingGarland: React.FC<OrnamentProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 120"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="toranGold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#9E7715" />
        <stop offset="50%" stopColor="#F5DA81" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    {/* Draping golden chains */}
    {[0, 200, 400, 600, 800, 1000].map((x) => (
      <g key={x}>
        <path
          d={`M${x} 0 Q${x + 100} 62 ${x + 200} 0`}
          fill="none"
          stroke="url(#toranGold)"
          strokeWidth="2"
          opacity="0.75"
        />
        <path
          d={`M${x + 15} 0 Q${x + 100} 44 ${x + 185} 0`}
          fill="none"
          stroke="#E8B4B8"
          strokeWidth="1.4"
          strokeDasharray="3 5"
          opacity="0.75"
        />
        {/* Marigold & Rose Floral Clusters */}
        <circle cx={x + 100} cy="32" r="7" fill="#D4AF37" opacity="0.9" />
        <circle cx={x + 100} cy="32" r="3.5" fill="#FFF8E7" />
        <circle cx={x + 58} cy="21" r="5" fill="#E8B4B8" opacity="0.85" />
        <circle cx={x + 142} cy="21" r="5" fill="#E8B4B8" opacity="0.85" />
        {/* Hanging Bell / Tassel */}
        <line
          x1={x + 100}
          y1="39"
          x2={x + 100}
          y2="68"
          stroke="url(#toranGold)"
          strokeWidth="1.5"
        />
        <path
          d={`M${x + 93} 78 L${x + 107} 78 L${x + 103} 66 L${x + 97} 66 Z`}
          fill="url(#toranGold)"
        />
        <circle cx={x + 100} cy="82" r="2.8" fill="#FFF8E7" />
        {/* Corner divider bead */}
        <line
          x1={x + 200}
          y1="0"
          x2={x + 200}
          y2="44"
          stroke="url(#toranGold)"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <circle cx={x + 200} cy="48" r="4" fill="#D4AF37" opacity="0.85" />
      </g>
    ))}
  </svg>
);

export const FloralCorner: React.FC<{
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}> = ({ className = '', flipX = false, flipY = false }) => {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
    >
      {/* Golden Corner Frame */}
      <path
        d="M12 160 V36 C12 22, 22 12, 36 12 H160"
        stroke="#D4AF37"
        strokeWidth="2"
        opacity="0.85"
      />
      <path
        d="M22 142 V40 C22 30, 30 22, 40 22 H142"
        stroke="#D4AF37"
        strokeWidth="1"
        opacity="0.55"
      />
      {/* Leaves */}
      <path
        d="M38 42 C56 26, 76 28, 86 40 C68 48, 52 50, 38 42 Z"
        fill="#123F35"
        opacity="0.82"
      />
      <path
        d="M42 38 C26 56, 28 76, 40 86 C48 68, 50 52, 42 38 Z"
        fill="#123F35"
        opacity="0.82"
      />
      <path
        d="M78 30 C94 18, 112 20, 120 30 C105 36, 90 36, 78 30 Z"
        fill="#123F35"
        opacity="0.65"
      />
      <path
        d="M30 78 C18 94, 20 112, 30 120 C36 105, 36 90, 30 78 Z"
        fill="#123F35"
        opacity="0.65"
      />
      {/* Primary Rose */}
      <circle cx="40" cy="40" r="18" fill="#650F29" />
      <circle cx="40" cy="40" r="13" fill="#8C1B3D" />
      <circle cx="38" cy="38" r="8" fill="#E8B4B8" opacity="0.9" />
      <circle cx="41" cy="41" r="4" fill="#D4AF37" />
      {/* Secondary Blossoms */}
      <circle cx="72" cy="28" r="9" fill="#E8B4B8" />
      <circle cx="72" cy="28" r="4" fill="#D4AF37" />
      <circle cx="28" cy="72" r="9" fill="#E8B4B8" />
      <circle cx="28" cy="72" r="4" fill="#D4AF37" />
      {/* Jasmine Buds */}
      <circle cx="102" cy="24" r="4.5" fill="#FFF8E7" stroke="#D4AF37" strokeWidth="1" />
      <circle cx="24" cy="102" r="4.5" fill="#FFF8E7" stroke="#D4AF37" strokeWidth="1" />
      <circle cx="62" cy="58" r="3" fill="#D4AF37" opacity="0.8" />
    </svg>
  );
};

export const PalaceArchFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  archColor?: string;
}> = ({ children, className = '', archColor = '#D4AF37' }) => (
  <div className={`relative p-3 sm:p-4 ${className}`}>
    {/* Outer scalloped arch silhouette */}
    <svg
      viewBox="0 0 360 460"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M14 446 V176 C14 96, 86 38, 180 14 C274 38, 346 96, 346 176 V446 Z"
        fill="none"
        stroke={archColor}
        strokeWidth="2.2"
        opacity="0.85"
      />
      <path
        d="M24 436 V180 C24 108, 92 52, 180 28 C268 52, 336 108, 336 180 V436 Z"
        fill="none"
        stroke={archColor}
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.6"
      />
      <circle cx="180" cy="14" r="5" fill={archColor} />
    </svg>
    <div
      className="relative overflow-hidden border border-[#D4AF37]/50 bg-[#350B18]/10 shadow-royal"
      style={{
        borderTopLeftRadius: '9999px',
        borderTopRightRadius: '9999px',
        borderBottomLeftRadius: '18px',
        borderBottomRightRadius: '18px',
      }}
    >
      {children}
    </div>
  </div>
);

export const MonogramCrest: React.FC<{
  left: string;
  right: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'gold' | 'ivory';
}> = ({ left, right, size = 'md', tone = 'gold' }) => {
  const dimensions =
    size === 'sm'
      ? 'h-11 w-11 text-sm'
      : size === 'lg'
        ? 'h-20 w-20 text-2xl'
        : 'h-14 w-14 text-base';

  const ringStroke = tone === 'ivory' ? '#FFF8E7' : '#D4AF37';

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full ${dimensions}`}
      aria-label={`Wedding monogram ${left} and ${right}`}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="#650F29"
          stroke={ringStroke}
          strokeWidth="2"
        />
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke={ringStroke}
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.8"
        />
        <path
          d="M50 4 L52 10 L58 10 L53 13 L55 19 L50 15 L45 19 L47 13 L42 10 L48 10 Z"
          fill={ringStroke}
        />
      </svg>
      <span className="relative z-10 font-serif-royal font-semibold tracking-wider text-[#FFF8E7]">
        {left}
        <span className="mx-0.5 text-[#D4AF37] font-script-couple">&amp;</span>
        {right}
      </span>
    </div>
  );
};
