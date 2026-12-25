export function PersonalMonogram({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="12" fill="currentColor" fillOpacity={0.08} />
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="10"
        fill="none"
        stroke="currentColor"
        strokeOpacity={0.3}
        strokeWidth="2"
      />
      <path
        fill="currentColor"
        d="M17.5 45V19h12.2c5.4 0 8.8 2.9 8.8 7.5 0 3.3-1.8 5.8-4.9 6.8l5.8 11.7h-6l-5.1-10.7h-5.4V45h-5.4zm5.4-15.2h6.3c2.4 0 3.8-1.2 3.8-3.2 0-2-1.4-3.1-3.8-3.1h-6.3v6.3z"
      />
      <circle cx="46.5" cy="41.5" r="4" fill="#3B82F6" />
    </svg>
  );
}
