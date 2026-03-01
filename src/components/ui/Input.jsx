import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  {
    label,
    error,
    className = '',
    ...props
  },
  ref
) {
  const baseStyles = `
    w-full
    px-[var(--spacing-4)] py-[calc(var(--spacing-2)*1.5)]
    font-sans text-base
    text-[var(--color-foreground)]
    bg-[var(--color-surface)]
    border border-[var(--color-border)]
    rounded-[var(--radius)]
    transition-all duration-[150ms] ease-in-out
    placeholder:text-[var(--color-muted)]
    focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]
    disabled:opacity-50 disabled:cursor-not-allowed
  `

  const errorStyles = error
    ? 'border-[var(--color-accent)] focus:border-[var(--color-accent)]'
    : ''

  return (
    <div className="flex flex-col gap-[var(--spacing-2)]">
      {label && (
        <label className="font-sans text-sm font-medium text-[var(--color-foreground)]">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`${baseStyles} ${errorStyles} ${className}`}
        {...props}
      />
      {error && (
        <span className="text-sm text-[var(--color-accent)]">{error}</span>
      )}
    </div>
  )
})

export default Input
