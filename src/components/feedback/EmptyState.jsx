import Button from '../ui/Button'

function EmptyState({
  title = 'Nothing here yet',
  message,
  actionLabel,
  onAction,
  icon,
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
        bg-[var(--color-border)]
      ">
        {icon || (
          <svg
            className="w-[var(--spacing-10)] h-[var(--spacing-10)] text-[var(--color-muted)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
            />
          </svg>
        )}
      </div>

      <h3 className="font-serif text-2xl font-medium text-[var(--color-foreground)] mb-[var(--spacing-2)]">
        {title}
      </h3>

      {message && (
        <p className="font-sans text-base text-[var(--color-muted)] max-w-[var(--max-content-width)] mb-[var(--spacing-6)]">
          {message}
        </p>
      )}

      {onAction && actionLabel && (
        <Button onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export default EmptyState
