import React from 'react';

interface MotifProps {
  className?: string;
}

export const LotusEmblem: React.FC<MotifProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 10C28 18 26 26 32 37C38 26 36 18 32 10Z"
      stroke="currentColor"
      strokeWidth="2.2"
      fill="currentColor"
      fillOpacity="0.16"
    />
    <path
      d="M32 37C22 31 18 22 20 15C25 20 28 28 32 37Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M32 37C42 31 46 22 44 15C39 20 36 28 32 37Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M32 39C18 37 11 29 10 22C16 24 24 30 32 39Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M32 39C46 37 53 29 54 22C48 24 40 30 32 39Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M14 45C22 42 42 42 50 45" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M21 51C27 49 37 49 43 51" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const DiyaLampIcon: React.FC<MotifProps & { flickering?: boolean }> = ({
  className = 'w-7 h-7',
  flickering = true,
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <g className={flickering ? 'animate-diya-flicker' : ''}>
      <path
        d="M32 9C27 17 25 23 27.5 28C29 31 35 31 36.5 28C39 23 37 17 32 9Z"
        fill="#E07A16"
        fillOpacity="0.88"
        stroke="#D4AF37"
        strokeWidth="1.5"
      />
      <path
        d="M32 16C30 20 29.5 23.5 31 26C31.7 27 32.3 27 33 26C34.5 23.5 34 20 32 16Z"
        fill="#FDFBF7"
      />
    </g>
    <path
      d="M12 34C12 34 19 46 32 46C45 46 52 34 52 34C46 36.5 39 37.5 32 37.5C25 37.5 18 36.5 12 34Z"
      stroke="currentColor"
      strokeWidth="2.2"
      fill="currentColor"
      fillOpacity="0.18"
      strokeLinejoin="round"
    />
    <path d="M23 49H41" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M18 54H46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const KalashIcon: React.FC<MotifProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Coconut */}
    <circle cx="32" cy="21" r="6.5" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.14" />
    {/* Mango leaves */}
    <path d="M24 23C18 19 14 14 14 14C19 14 23 17 26 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M40 23C46 19 50 14 50 14C45 14 41 17 38 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M21 26C16 25 11 22 11 22C15 21 19 22 23 25" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M43 26C48 25 53 22 53 22C49 21 45 22 41 25" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    {/* Kalash pot */}
    <path
      d="M23 27H41L39 32C44 35 46 41 44 46C42 50.5 37.5 53 32 53C26.5 53 22 50.5 20 46C18 41 20 35 25 32L23 27Z"
      stroke="currentColor"
      strokeWidth="2.1"
      fill="currentColor"
      fillOpacity="0.14"
      strokeLinejoin="round"
    />
    <path d="M23 56H41" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M28 40L32 36L36 40L32 44L28 40Z" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const OmSacredIcon: React.FC<MotifProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M19 23C22 19 29 19 31 24C32.5 28 28 32 23 32C29 32 34 36 33 42C32 47 25 50 19 47C15 45 13 41 14 37"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M31 33C36 30 41 29 45 31C50 33 51 40 47 45C43 49 37 48 35 43"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path d="M28 16C33 19 41 19 46 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="37" cy="11.5" r="2.2" fill="currentColor" />
  </svg>
);

export const PoojaBellIcon: React.FC<MotifProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="12" r="3.5" stroke="currentColor" strokeWidth="2" />
    <path d="M32 15.5V22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <path
      d="M21 31C21 25 25.8 21 32 21C38.2 21 43 25 43 31C43 39 47 44 50 47H14C17 44 21 39 21 31Z"
      stroke="currentColor"
      strokeWidth="2.2"
      fill="currentColor"
      fillOpacity="0.14"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="51" r="3" fill="currentColor" />
  </svg>
);

export const TempleArchIcon: React.FC<MotifProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M15 54V28C15 19 23 13 32 9C41 13 49 19 49 28V54"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M21 54V30C21 23.5 26 18.5 32 15.5C38 18.5 43 23.5 43 30V54"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeOpacity="0.7"
    />
    <path d="M11 54H53" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="32" cy="29" r="3.5" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const MandalaWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <g stroke="currentColor" strokeWidth="1">
      <circle cx="200" cy="200" r="185" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="158" />
      <circle cx="200" cy="200" r="124" strokeDasharray="2 5" />
      <circle cx="200" cy="200" r="88" />
      <circle cx="200" cy="200" r="46" />
      {Array.from({ length: 16 }).map((_, idx) => {
        const angle = idx * 22.5;
        return (
          <g key={idx} transform={`rotate(${angle} 200 200)`}>
            <path d="M200 18 C212 52 212 88 200 112 C188 88 188 52 200 18 Z" strokeOpacity="0.75" />
            <path d="M200 112 C208 134 208 152 200 164 C192 152 192 134 200 112 Z" strokeOpacity="0.55" />
            <circle cx="200" cy="30" r="2.2" fill="currentColor" fillOpacity="0.6" />
          </g>
        );
      })}
      {Array.from({ length: 8 }).map((_, idx) => {
        const angle = idx * 45 + 22.5;
        return (
          <g key={`inner-${idx}`} transform={`rotate(${angle} 200 200)`}>
            <path d="M200 154 L208 175 L200 194 L192 175 Z" strokeOpacity="0.8" />
          </g>
        );
      })}
    </g>
  </svg>
);

export const TempleArchOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 320 44" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 40 C48 40 74 26 112 20 C138 16 150 9 160 3 C170 9 182 16 208 20 C246 26 272 40 312 40"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M28 40 C64 40 88 29 120 24 C142 20 152 14 160 9 C168 14 178 20 200 24 C232 29 256 40 292 40"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
    />
    <circle cx="160" cy="18" r="3" fill="currentColor" />
    <circle cx="110" cy="27" r="1.8" fill="currentColor" fillOpacity="0.7" />
    <circle cx="210" cy="27" r="1.8" fill="currentColor" fillOpacity="0.7" />
  </svg>
);

export const SacredDivider: React.FC<{ dark?: boolean; label?: string }> = ({
  dark = true,
  label,
}) => (
  <div className="flex items-center justify-center gap-3 my-4">
    <span
      className={`h-px w-12 sm:w-20 ${
        dark
          ? 'bg-gradient-to-r from-transparent to-[#D4AF37]/70'
          : 'bg-gradient-to-r from-transparent to-[#B8860B]/60'
      }`}
    />
    <LotusEmblem
      className={`w-5 h-5 shrink-0 ${dark ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`}
    />
    {label ? (
      <span
        className={`text-[11px] uppercase tracking-[0.26em] font-medium ${
          dark ? 'text-[#D4AF37]' : 'text-[#7A4E11]'
        }`}
      >
        {label}
      </span>
    ) : null}
    {label ? (
      <LotusEmblem
        className={`w-5 h-5 shrink-0 ${dark ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`}
      />
    ) : null}
    <span
      className={`h-px w-12 sm:w-20 ${
        dark
          ? 'bg-gradient-to-l from-transparent to-[#D4AF37]/70'
          : 'bg-gradient-to-l from-transparent to-[#B8860B]/60'
      }`}
    />
  </div>
);
