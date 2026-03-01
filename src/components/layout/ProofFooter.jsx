import Checkbox from '../ui/Checkbox'

function ProofFooter({
  items = [],
  onChange,
  className = '',
}) {
  const defaultItems = [
    { id: 'ui', label: 'UI Built', checked: false },
    { id: 'logic', label: 'Logic Working', checked: false },
    { id: 'test', label: 'Test Passed', checked: false },
    { id: 'deployed', label: 'Deployed', checked: false },
  ]

  const checklistItems = items.length > 0 ? items : defaultItems

  return (
    <footer
      className={`
        bg-[var(--color-surface)]
        border-t border-[var(--color-border)]
        px-[var(--spacing-6)]
        py-[var(--spacing-4)]
        ${className}
      `}
    >
      <div className="flex flex-wrap items-center gap-[var(--spacing-6)]">
        {checklistItems.map((item) => (
          <Checkbox
            key={item.id}
            label={item.label}
            checked={item.checked}
            onChange={() => onChange?.(item.id)}
          />
        ))}
      </div>
    </footer>
  )
}

export default ProofFooter
