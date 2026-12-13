import { agencyConfig } from '../../config/agencyConfig';

export default function BrandLogo({ showTagline = false, size = 'md' }) {
  const iconDimensions = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex ${iconDimensions} items-center justify-center rounded-xl bg-gradient-to-br from-electric-400/20 via-blue-600/25 to-nova-500/30 border border-white/15 shadow-glow`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="brand-w" x1="4" y1="8" x2="36" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <path
            d="M6 12L12.5 29L20 15L27.5 29L34 12"
            stroke="url(#brand-w)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="9" r="2.6" fill="#38BDF8" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight text-white ${textSize}`}>
          {agencyConfig.brand.shortName}
          <span className="gradient-text"> Studio</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] font-medium tracking-wide text-slate-400">
            Web Engineering • Global
          </span>
        )}
      </span>
    </span>
  );
}
