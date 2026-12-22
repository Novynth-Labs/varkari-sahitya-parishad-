/** The saffron flag carried in the Wari. Marks section headings. */
export function PatakaFlag({ className = "h-[1.625rem]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 28"
      aria-hidden
      className={`w-auto shrink-0 fill-saffron ${className}`}
    >
      <path d="M0 0l24 11.5L4 18.5V28H0z" />
    </svg>
  );
}
