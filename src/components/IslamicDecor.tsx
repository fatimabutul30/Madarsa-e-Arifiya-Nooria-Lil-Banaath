/**
 * Pure SVG/CSS Islamic geometric ornaments and dividers.
 * These are strictly decorative architectural accents and are never
 * presented as photographs of the institution.
 */

export function GoldDivider({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const lineColor = light ? 'bg-[#C6A15B]/45' : 'bg-[#C6A15B]/55';
  const strokeColor = light ? '#E7D5AB' : '#C6A15B';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <circle cx="12" cy="12" r="2.2" fill={strokeColor} />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
    </div>
  );
}

export function StarOctagram({
  className = 'w-5 h-5',
  color = '#C6A15B',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        stroke={color}
        strokeWidth="1.4"
      />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        transform="rotate(45 16 16)"
        stroke={color}
        strokeWidth="1.4"
      />
      <circle cx="16" cy="16" r="2.5" fill={color} />
    </svg>
  );
}

export function ArchCrestBorder({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`w-full h-7 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 27H140C165 27 180 6 200 2C220 6 235 27 260 27H400"
        stroke="#C6A15B"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <circle cx="200" cy="13" r="2.2" fill="#C6A15B" />
    </svg>
  );
}
