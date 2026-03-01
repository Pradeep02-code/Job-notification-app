import { forwardRef } from 'react'

const Card = forwardRef(function Card(
  {
    children,
    padding = 'md',
    className = '',
    ...props
  },
  ref
) {
  const paddingSizes = {
    sm: 'p-[var(--spacing-4)]',
    md: 'p-[var(--spacing-6)]',
    lg: 'p-[var(--spacing-10)]',
  }

  const baseStyles = `
    bg-[var(--color-surface)]
    border border-[var(--color-border)]
    rounded-[var(--radius)]
  `

  return (
    <div
      ref={ref}
      className={`${baseStyles} ${paddingSizes[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
})

function CardHeader({ children, className = '' }) {
  return (
    <div className={`mb-[var(--spacing-4)] ${className}`}>
      {children}
    </div>
  )
}

function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`font-serif text-xl font-medium text-[var(--color-foreground)] ${className}`}>
      {children}
    </h3>
  )
}

function CardDescription({ children, className = '' }) {
  return (
    <p className={`text-sm text-[var(--color-muted)] mt-[var(--spacing-2)] ${className}`}>
      {children}
    </p>
  )
}

function CardContent({ children, className = '' }) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

function CardFooter({ children, className = '' }) {
  return (
    <div className={`mt-[var(--spacing-6)] flex items-center gap-[var(--spacing-4)] ${className}`}>
      {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Title = CardTitle
Card.Description = CardDescription
Card.Content = CardContent
Card.Footer = CardFooter

export default Card
