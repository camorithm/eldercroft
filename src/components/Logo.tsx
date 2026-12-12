/** Built-in Eldercroft wordmark (used when no logo is uploaded in the Header global). */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo${light ? ' logo--light' : ''}`}>
      <svg viewBox="0 0 40 40" aria-hidden="true" className="logo__mark">
        <circle cx="20" cy="20" r="19" fill="currentColor" opacity="0.12" />
        <path
          d="M20 31c0-8 1.5-13.5 9-18-1 7.5-4 12.8-9 18zM20 31c0-6.5-1.3-11-7-14.5.8 6 3.2 10.2 7 14.5z"
          fill="currentColor"
        />
        <path d="M20 31V18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">Eldercroft</span>
        <span className="logo__tag">Dementia care home</span>
      </span>
    </span>
  )
}
