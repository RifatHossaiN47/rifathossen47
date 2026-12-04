export function PersonalMonogram({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" fill="currentColor" fillOpacity={0.08} />
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        fill="currentColor"
        d="M18 45V19h12.2c5.4 0 8.8 2.9 8.8 7.5 0 3.3-1.8 5.8-4.9 6.8l5.8 11.7h-6l-5.1-10.7h-5.4V45H18zm5.4-15.2h6.3c2.4 0 3.8-1.2 3.8-3.2 0-2-1.4-3.1-3.8-3.1h-6.3v6.3z"
      />
      <rect x="44" y="39.5" width="5.5" height="5.5" fill="currentColor" />
    </svg>
  );
}
