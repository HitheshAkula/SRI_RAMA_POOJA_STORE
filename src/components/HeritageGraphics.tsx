import React, { memo } from 'react';

interface HeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

const FlourishOrnament: React.FC<{ flip?: boolean }> = memo(({ flip = false }) => (
  <svg
    viewBox="0 0 64 24"
    fill="none"
    aria-hidden="true"
    className={`w-12 sm:w-14 h-5 text-[var(--color-ornament)] shrink-0 ${
      flip ? '-scale-x-100' : ''
    }`}
  >
    <path
      d="M2 12H24C29 12 31 6 37 6C42 6 44 10 41 12C39 13.5 36.5 12 37.5 10"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M24 12C29 12 31 18 37 18C42 18 44 14 41 12"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M46 12C50 9 55 9 59 12C55 15 50 15 46 12Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="currentColor"
      fillOpacity="0.16"
    />
    <circle cx="62" cy="12" r="1.4" fill="currentColor" />
  </svg>
));

export const HeritageSectionHeading: React.FC<HeadingProps> = memo(
  ({ title, subtitle, className = '' }) => (
    <div className={`text-center mb-8 sm:mb-10 ${className}`}>
      <div className="flex items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
        <span className="hidden sm:block h-px flex-1 bg-gradient-to-r from-transparent to-[var(--color-border)]" />
        <FlourishOrnament />
        <h2 className="section-heading text-[22px] sm:text-[28px] lg:text-[31px] tracking-[0.08em] uppercase text-[var(--color-heading)] leading-tight px-1">
          {title}
        </h2>
        <FlourishOrnament flip />
        <span className="hidden sm:block h-px flex-1 bg-gradient-to-l from-transparent to-[var(--color-border)]" />
      </div>
      {subtitle ? (
        <p className="mt-2.5 text-sm sm:text-[15px] text-[var(--color-text-muted)] max-w-2xl mx-auto">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
);

export const OrnamentalCardFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ children, className = '', onClick }) => (
  <div onClick={onClick} className={`heritage-card heritage-card-corners p-2 ${className}`}>
    <div className="h-full border border-[var(--color-border)]/75 bg-[var(--color-white)]/65 rounded-[3px] flex flex-col">
      {children}
    </div>
  </div>
);

export const MandalaCorner: React.FC<{ className?: string }> = memo(({ className = '' }) => (
  <svg
    viewBox="0 0 260 260"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none text-[var(--color-ornament)] ${className}`}
  >
    <g stroke="currentColor" strokeWidth="0.9">
      <circle cx="130" cy="130" r="118" strokeDasharray="3 5" />
      <circle cx="130" cy="130" r="96" />
      <circle cx="130" cy="130" r="70" strokeDasharray="2 4" />
      <circle cx="130" cy="130" r="44" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 130 130)`}>
          <path d="M130 14C138 36 138 58 130 76C122 58 122 36 130 14Z" />
          <path d="M130 76C135 90 135 102 130 112C125 102 125 90 130 76Z" strokeOpacity="0.65" />
        </g>
      ))}
    </g>
  </svg>
));

export const LotusLineArt: React.FC<{ className?: string }> = memo(({ className = '' }) => (
  <svg
    viewBox="0 0 180 220"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none text-[var(--color-ornament)] ${className}`}
  >
    <g stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
      <path d="M90 66C80 86 78 106 90 124C102 106 100 86 90 66Z" />
      <path d="M90 124C68 112 62 90 68 72C78 84 85 102 90 124Z" />
      <path d="M90 124C112 112 118 90 112 72C102 84 95 102 90 124Z" />
      <path d="M90 126C56 120 44 102 46 84C60 92 74 106 90 126Z" />
      <path d="M90 126C124 120 136 102 134 84C120 92 106 106 90 126Z" />
      <path d="M90 128C48 130 32 118 32 104C48 108 68 116 90 128Z" />
      <path d="M90 128C132 130 148 118 148 104C132 108 112 116 90 128Z" />
      <path d="M90 128V208" />
      <path d="M62 178C46 172 34 156 38 142C52 146 66 158 74 174" />
      <path d="M136 32C130 44 130 56 136 64C142 56 142 44 136 32Z" />
    </g>
  </svg>
));

export const TulsiLineArt: React.FC<{ className?: string }> = memo(({ className = '' }) => (
  <svg
    viewBox="0 0 140 280"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none text-[var(--color-ornament)] ${className}`}
  >
    <g stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
      <path d="M66 266C66 206 68 142 66 36" />
      <circle cx="66" cy="24" r="3" />
      <circle cx="62" cy="36" r="2.6" />
      <circle cx="70" cy="40" r="2.6" />
      {[78, 118, 158, 200].map((y) => (
        <g key={y}>
          <path
            d={`M66 ${y}C50 ${y - 6} 34 ${y - 18} 28 ${y - 30}C44 ${y - 30} 58 ${y - 18} 66 ${y}Z`}
          />
          <path
            d={`M66 ${y + 10}C82 ${y + 4} 98 ${y - 8} 104 ${y - 20}C88 ${y - 20} 74 ${y - 8} 66 ${y + 10}Z`}
          />
        </g>
      ))}
    </g>
  </svg>
));

export const MarigoldLineArt: React.FC<{ className?: string }> = memo(({ className = '' }) => (
  <svg
    viewBox="0 0 160 220"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none text-[var(--color-ornament)] ${className}`}
  >
    <g stroke="currentColor" strokeWidth="1">
      <g transform="translate(88 64)">
        <circle cx="0" cy="0" r="32" strokeDasharray="3 2" />
        <circle cx="0" cy="0" r="20" />
        <circle cx="0" cy="0" r="9" />
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 36})`}
            d="M0 -34C6 -24 6 -14 0 -10C-6 -14 -6 -24 0 -34Z"
          />
        ))}
      </g>
      <g transform="translate(56 142)">
        <circle cx="0" cy="0" r="24" strokeDasharray="2 2" />
        <circle cx="0" cy="0" r="14" />
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 45})`}
            d="M0 -26C5 -18 5 -10 0 -6C-5 -10 -5 -18 0 -26Z"
          />
        ))}
      </g>
      <path d="M88 96V208" />
    </g>
  </svg>
));

export const BotanicalMargins: React.FC = memo(() => (
  <div
    className="botanical-margins-layer pointer-events-none fixed inset-0 z-0 overflow-hidden hidden min-[1320px]:block"
    aria-hidden="true"
  >
    <MandalaCorner className="w-56 h-56 -top-20 -left-20 absolute opacity-45" />
    <TulsiLineArt className="w-32 h-64 top-52 -left-3 absolute opacity-55" />
    <LotusLineArt className="w-40 h-52 bottom-4 -left-4 absolute opacity-55" />

    <LotusLineArt className="w-40 h-52 top-24 -right-4 absolute opacity-55 -scale-x-100" />
    <MandalaCorner className="w-52 h-52 top-[46%] -right-24 absolute opacity-35" />
    <MarigoldLineArt className="w-36 h-48 bottom-6 -right-2 absolute opacity-50" />
  </div>
));
