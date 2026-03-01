import { EmptyState } from '../components'

function Saved() {
  return (
    <div className="px-[var(--spacing-6)] py-[var(--spacing-10)]">
      <div className="max-w-[var(--max-content-width)] mx-auto">
        <header className="mb-[var(--spacing-10)]">
          <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-2)]">
            Saved Jobs
          </h1>
          <p className="font-sans text-base text-[var(--color-muted)]">
            Jobs you have bookmarked for later review.
          </p>
        </header>

        <EmptyState
          title="No saved jobs yet"
          message="When you find jobs worth revisiting, save them here. Your bookmarked opportunities will be organized and easy to access."
        />
      </div>
    </div>
  )
}

export default Saved
