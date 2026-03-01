function ContextHeader({
  headline,
  subtext,
  className = '',
}) {
  return (
    <div
      className={`
        py-[var(--spacing-10)]
        px-[var(--spacing-6)]
        border-b border-[var(--color-border)]
        bg-[var(--color-surface)]
        ${className}
      `}
    >
      <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-2)]">
        {headline}
      </h1>
      {subtext && (
        <p className="font-sans text-base text-[var(--color-muted)] max-w-[var(--max-content-width)]">
          {subtext}
        </p>
      )}
    </div>
  )
}

export default ContextHeader
