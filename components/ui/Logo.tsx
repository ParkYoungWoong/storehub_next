export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="currentColor"
      aria-hidden="true">
      <rect
        x="7"
        y="27"
        width="8"
        height="14"
        rx="3"
      />
      <rect
        x="20"
        y="17"
        width="8"
        height="24"
        rx="3"
      />
      <rect
        x="33"
        y="7"
        width="8"
        height="34"
        rx="3"
      />
    </svg>
  )
}
