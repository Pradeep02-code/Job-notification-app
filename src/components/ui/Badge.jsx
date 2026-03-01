const variants = {
  default: `
    bg-[var(--color-border)]
    text-[var(--color-foreground)]
  `,
  success: `
    bg-[color-mix(in_srgb,var(--color-success)_15%,transparent)]
    text-[var(--color-success)]
  `,
  warning: `
    bg-[color-mix(in_srgb,var(--color-warning)_15%,transparent)]
    text-[var(--color-warning)]
  `,
  accent: `
    bg-[color-mix(in_srgb,var(--color-accent)_15%,transparent)]
    text-[var(--color-accent)]
  `,
}

function Badge({
  children,
  variant = 'default',
  className = '',
}) {
  const baseStyles = `
    inline-flex items-center
    px-[calc(var(--spacing-2)*1.5)] py-[calc(var(--spacing-2)*0.5)]
    text-xs font-medium
    rounded-full
  `

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

export default Badge
