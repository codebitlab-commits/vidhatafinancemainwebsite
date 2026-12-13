interface LogoProps {
  className?: string;
}

export default function Logo({ className = 'h-10 w-10' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Vidhata Finance logo"
    >
      <rect width="64" height="64" rx="14" fill="#142D59" />
      <path
        d="M18 18l14 26 14-26"
        fill="none"
        stroke="#E5AD19"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
