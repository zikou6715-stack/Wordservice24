import { useApp } from '../context/AppContext';

export function BrandLogo({
  size = 'md',
  inverse = false,
}: {
  size?: 'sm' | 'md' | 'lg';
  inverse?: boolean;
}) {
  const { t } = useApp();
  const iconBox =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className={`${iconBox} shrink-0`}
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={inverse ? '#FFFFFF' : '#0B1E3D'}
        />
        <circle
          cx="20"
          cy="20"
          r="9.5"
          stroke={inverse ? '#0B1E3D' : '#FFFFFF'}
          strokeWidth="2"
        />
        <ellipse
          cx="20"
          cy="20"
          rx="4.6"
          ry="9.5"
          stroke={inverse ? '#0B1E3D' : '#FFFFFF'}
          strokeWidth="1.6"
        />
        <path
          d="M11 20H29"
          stroke="#7C3AED"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display font-bold tracking-tight ${textSize} ${
          inverse ? 'text-white' : 'text-[#0B1E3D]'
        }`}
      >
        {t.brandName}
      </span>
    </span>
  );
}
