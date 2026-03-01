import Button from '../ui/Button'

function ErrorState({
  title = 'Something went wrong',
  message,
  suggestion,
  onRetry,
  retryLabel = 'Try again',
  className = '',
}) {
  return (
    <div
      className={`
        flex flex-col items-center justify-center
        text-center
        py-[var(--spacing-16)]
        px-[var(--spacing-6)]
        ${className}
      `}
    >
      <div className="
        w-[var(--spacing-16)] h-[var(--spacing-16)]
        mb-[var(--spacing-6)]
        flex items-center justify-center
        rounded-full
        bg-[color-mix(in_srgb,var(--color-accent)_10%,transparent)]
      ">
        <svg
          className="w-[var(--spacing-10)] h-[var(--spacing-10)] text-[var(--color-accent)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
          />
        </svg>
      </div>

      <h3 className="font-serif text-2xl font-medium text-[var(--color-foreground)] mb-[var(--spacing-2)]">
        {title}
      </h3>

      {message && (
        <p className="font-sans text-base text-[var(--color-muted)] max-w-[var(--max-content-width)] mb-[var(--spacing-4)]">
          {message}
        </p>
      )}

      {suggestion && (
        <p className="font-sans text-sm text-[var(--color-muted)] max-w-[var(--max-content-width)] mb-[var(--spacing-6)]">
          {suggestion}
        </p>
      )}

      {onRetry && (
        <Button onClick={onRetry} variant="secondary">
          {retryLabel}
        </Button>
      )}
    </div>
  )
}

export default ErrorState
