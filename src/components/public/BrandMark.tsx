/** The practice's mark: a point resting on a level line, an abstract sign of balance. Decorative. */
export function BrandMark({ className = 'h-9 w-9', onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="20" fill={onDark ? '#F6F4F0' : '#1F3F8F'} />
      <path d="M17 41h30" stroke={onDark ? '#1F3F8F' : '#F6F4F0'} strokeWidth="5" strokeLinecap="round" />
      <circle cx="32" cy="27" r="7" fill="#C98B5E" />
    </svg>
  )
}
