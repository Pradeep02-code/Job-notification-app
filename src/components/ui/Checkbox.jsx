import { forwardRef } from 'react'

const Checkbox = forwardRef(function Checkbox(
  {
    label,
    checked = false,
    onChange,
    disabled = false,
    className = '',
    ...props
  },
  ref
) {
  const checkboxStyles = `
    relative
    w-[18px] h-[18px]
    appearance-none
    bg-[var(--color-surface)]
    border border-[var(--color-border)]
    rounded-[var(--radius)]
    cursor-pointer
    transition-all duration-[150ms] ease-in-out
    checked:bg-[var(--color-accent)]
    checked:border-[var(--color-accent)]
    hover:border-[var(--color-muted)]
    focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `

  const checkmarkStyles = `
    pointer-events-none
    absolute left-[5px] top-[2px]
    w-[6px] h-[10px]
    border-r-2 border-b-2 border-white
    rotate-45
    opacity-0
    transition-opacity duration-[150ms] ease-in-out
  `

  return (
    <label
      className={`inline-flex items-center gap-[var(--spacing-2)] cursor-pointer ${
        disabled ? 'cursor-not-allowed opacity-50' : ''
      } ${className}`}
    >
      <span className="relative inline-flex">
        <input
          ref={ref}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className={checkboxStyles}
          {...props}
        />
        <span
          className={checkmarkStyles}
          style={{ opacity: checked ? 1 : 0 }}
        />
      </span>
      {label && (
        <span className="font-sans text-sm text-[var(--color-foreground)] select-none">
          {label}
        </span>
      )}
    </label>
  )
})

export default Checkbox
