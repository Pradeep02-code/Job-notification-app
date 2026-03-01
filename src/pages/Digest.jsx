import { EmptyState } from '../components'

function Digest() {
  return (
    <div className="px-[var(--spacing-6)] py-[var(--spacing-10)]">
      <div className="max-w-[var(--max-content-width)] mx-auto">
        <header className="mb-[var(--spacing-10)]">
          <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-2)]">
            Daily Digest
          </h1>
          <p className="font-sans text-base text-[var(--color-muted)]">
            Your curated job summary, delivered every morning.
          </p>
        </header>

        <EmptyState
          title="No digest available yet"
          message="Your personalized daily summary will appear here at 9AM each day. It will contain the top matches based on your preferences, ready for quick review."
        />
      </div>
    </div>
  )
}

export default Digest
