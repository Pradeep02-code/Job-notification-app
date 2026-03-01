import Badge from '../ui/Badge'

function TopBar({
  appName = 'Job Notification App',
  currentStep,
  totalSteps,
  status = 'not_started',
}) {
  const statusConfig = {
    not_started: { label: 'Not Started', variant: 'default' },
    in_progress: { label: 'In Progress', variant: 'warning' },
    shipped: { label: 'Shipped', variant: 'success' },
  }

  const { label, variant } = statusConfig[status] || statusConfig.not_started

  return (
    <header
      className="
        h-[var(--topbar-height)]
        bg-[var(--color-surface)]
        border-b border-[var(--color-border)]
        px-[var(--spacing-6)]
        flex items-center justify-between
      "
    >
      <div className="flex items-center">
        <span className="font-serif text-lg font-medium text-[var(--color-foreground)]">
          {appName}
        </span>
      </div>

      {currentStep && totalSteps && (
        <div className="flex items-center">
          <span className="font-sans text-sm text-[var(--color-muted)]">
            Step {currentStep} / {totalSteps}
          </span>
        </div>
      )}

      <div className="flex items-center">
        <Badge variant={variant}>{label}</Badge>
      </div>
    </header>
  )
}

export default TopBar
