import { forwardRef } from 'react'

const variants = {
  primary: `
    bg-[var(--color-accent)] 
    text-white 
    hover:bg-[var(--color-accent-hover)]
    active:bg-[var(--color-accent-hover)]
  `,
  secondary: `
    bg-transparent 
    text-[var(--color-accent)] 
    border border-[var(--color-accent)]
    hover:bg-[var(--color-accent)] 
    hover:text-white
  `,
  ghost: `
    bg-transparent 
    text-[var(--color-foreground)] 
    hover:bg-[var(--color-border)]
  `,
}

const sizes = {
  sm: 'px-[var(--spacing-4)] py-[var(--spacing-2)] text-sm',
  md: 'px-[var(--spacing-6)] py-[calc(var(--spacing-2)*1.5)] text-base',
  lg: 'px-[var(--spacing-10)] py-[var(--spacing-4)] text-lg',
}

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    className = '',
    ...props
  },
  ref
) {
  const baseStyles = `
    inline-flex items-center justify-center
    font-sans font-medium
    rounded-[var(--radius)]
    transition-all duration-[150ms] ease-in-out
    cursor-pointer
    disabled:opacity-50 disabled:cursor-not-allowed
  `

  return (
    <button
      ref={ref}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
})

export default Button
