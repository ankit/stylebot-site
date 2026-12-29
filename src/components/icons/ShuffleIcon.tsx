export default function ShuffleIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h3.5c1.6 0 3 .8 3.9 2.1l3.7 5.8A4.6 4.6 0 0 0 18 16h3M3 18h3.5c1.6 0 3-.8 3.9-2.1l.5-.8M13.6 8.9l.5-.8A4.6 4.6 0 0 1 18 6h3M18.5 3.5 21 6l-2.5 2.5M18.5 13.5 21 16l-2.5 2.5" />
    </svg>
  );
}
