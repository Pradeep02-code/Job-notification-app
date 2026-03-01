function Proof() {
  return (
    <div className="px-[var(--spacing-6)] py-[var(--spacing-10)]">
      <div className="max-w-[var(--max-content-width)] mx-auto">
        <header className="mb-[var(--spacing-10)]">
          <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-2)]">
            Proof of Work
          </h1>
          <p className="font-sans text-base text-[var(--color-muted)]">
            Artifacts and evidence of project completion.
          </p>
        </header>

        <div className="py-[var(--spacing-16)] text-center">
          <p className="font-sans text-base text-[var(--color-muted)] leading-relaxed">
            This section will document the build process, screenshots, and deployment evidence as the project progresses.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Proof
