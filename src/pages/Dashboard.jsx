import { EmptyState } from '../components'

function Dashboard() {
  return (
    <div className="px-[var(--spacing-6)] py-[var(--spacing-10)]">
      <div className="max-w-[var(--max-content-width)] mx-auto">
        <header className="mb-[var(--spacing-10)]">
          <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-2)]">
            Dashboard
          </h1>
          <p className="font-sans text-base text-[var(--color-muted)]">
            Your matched job opportunities appear here.
          </p>
        </header>

        <EmptyState
          title="No jobs yet"
          message="In the next step, you will load a realistic dataset. Your precision-matched opportunities will appear here."
        />
      </div>
    </div>
  )
}

export default Dashboard
