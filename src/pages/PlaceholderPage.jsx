function PlaceholderPage({ title }) {
  return (
    <div className="px-[var(--spacing-6)] py-[var(--spacing-16)]">
      <div className="max-w-[var(--max-content-width)] mx-auto">
        <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-4)]">
          {title}
        </h1>
        <p className="font-sans text-base text-[var(--color-muted)] leading-relaxed">
          This section will be built in the next step.
        </p>
      </div>
    </div>
  )
}

export default PlaceholderPage
