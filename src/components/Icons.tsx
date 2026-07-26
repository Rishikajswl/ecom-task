interface IconProps {
  size?: number;
  className?: string;
}

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function CameraIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} aria-hidden>
      <rect x="3.5" y="5.5" width="13" height="10" rx="2.5" />
      <path d="M16.5 9.5 20.5 7v8l-4-2.5" />
      <circle cx="10" cy="10.5" r="2.2" />
    </svg>
  );
}

export function PlanIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} aria-hidden>
      <path d="M12 3.5c2.5 1.6 5 2.3 7.5 2.4v6.3c0 4.3-3.1 7-7.5 8.8-4.4-1.8-7.5-4.5-7.5-8.8V5.9C7 5.8 9.5 5.1 12 3.5Z" />
      <path d="m8.8 11.8 2.3 2.3 4.1-4.4" />
    </svg>
  );
}

export function SensorIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} aria-hidden>
      <circle cx="12" cy="13" r="2" />
      <path d="M8.5 9.5a5 5 0 0 1 7 0" />
      <path d="M6 7a8.5 8.5 0 0 1 12 0" />
      <path d="M12 15v4.5" />
    </svg>
  );
}

export function ShieldPlusIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} aria-hidden>
      <rect x="4" y="7.5" width="16" height="12" rx="2" />
      <path d="M8 7.5V6a4 4 0 0 1 8 0v1.5" />
      <path d="M12 11v5M9.5 13.5h5" />
    </svg>
  );
}

export function ChevronIcon({ size = 16, className, up = false }: IconProps & { up?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...base}
      strokeWidth={2.2}
      className={className}
      style={{ transform: up ? "rotate(180deg)" : undefined, transition: "transform 160ms ease" }}
      aria-hidden
    >
      <path d="m6 9.5 6 6 6-6" />
    </svg>
  );
}

export function TruckIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} aria-hidden>
      <path d="M2.5 6.5h11v10h-11z" />
      <path d="M13.5 9.5h4l3 3v4h-7" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </svg>
  );
}

/** Starburst seal used for the satisfaction-guarantee badge. */
export function GuaranteeSeal({ size = 64, className }: IconProps) {
  const points: string[] = [];
  const spikes = 24;
  for (let i = 0; i < spikes * 2; i++) {
    const radius = i % 2 === 0 ? 32 : 27.5;
    const angle = (Math.PI * i) / spikes;
    points.push(`${32 + radius * Math.sin(angle)},${32 - radius * Math.cos(angle)}`);
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden>
      <polygon points={points.join(" ")} fill="#5A31F4" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
      <text
        x="32"
        y="27"
        textAnchor="middle"
        fill="#fff"
        fontSize="12"
        fontWeight="800"
        fontFamily="inherit"
      >
        100%
      </text>
      <text x="32" y="37" textAnchor="middle" fill="#fff" fontSize="5.2" fontWeight="700" fontFamily="inherit">
        Wyze satisfaction
      </text>
      <text x="32" y="44" textAnchor="middle" fill="#fff" fontSize="5.2" fontWeight="700" fontFamily="inherit">
        guarantee
      </text>
    </svg>
  );
}

export function StepIcon({ name, size = 20 }: { name: string; size?: number }) {
  switch (name) {
    case "camera":
      return <CameraIcon size={size} />;
    case "plan":
      return <PlanIcon size={size} />;
    case "sensor":
      return <SensorIcon size={size} />;
    default:
      return <ShieldPlusIcon size={size} />;
  }
}
