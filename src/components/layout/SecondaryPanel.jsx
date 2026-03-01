function SecondaryPanel({
  children,
  className = '',
}) {
  return (
    <aside
      className={`
        w-full
        lg:w-[30%]
        lg:min-w-[280px]
        lg:max-w-[400px]
        bg-[var(--color-surface)]
        border-l border-[var(--color-border)]
        p-[var(--spacing-6)]
        overflow-y-auto
        ${className}
      `}
    >
      {children}
    </aside>
  )
}

function PanelSection({ title, children, className = '' }) {
  return (
    <div className={`mb-[var(--spacing-6)] last:mb-0 ${className}`}>
      {title && (
        <h4 className="font-sans text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider mb-[var(--spacing-4)]">
          {title}
        </h4>
      )}
      {children}
    </div>
  )
}

SecondaryPanel.Section = PanelSection

export default SecondaryPanel
