function PrimaryWorkspace({
  children,
  className = '',
}) {
  return (
    <main
      className={`
        flex-1
        min-w-0
        p-[var(--spacing-6)]
        overflow-y-auto
        ${className}
      `}
    >
      <div className="max-w-[var(--max-content-width)]">
        {children}
      </div>
    </main>
  )
}

export default PrimaryWorkspace
