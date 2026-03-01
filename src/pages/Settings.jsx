import { Card, Input, Button } from '../components'

function Settings() {
  return (
    <div className="px-[var(--spacing-6)] py-[var(--spacing-10)]">
      <div className="max-w-[var(--max-content-width)] mx-auto">
        <header className="mb-[var(--spacing-10)]">
          <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-2)]">
            Preferences
          </h1>
          <p className="font-sans text-base text-[var(--color-muted)]">
            Configure your job tracking criteria.
          </p>
        </header>

        <div className="flex flex-col gap-[var(--spacing-6)]">
          <Card>
            <Card.Header>
              <Card.Title>Role Keywords</Card.Title>
              <Card.Description>
                Enter the job titles or keywords you want to track.
              </Card.Description>
            </Card.Header>
            <Card.Content>
              <Input
                placeholder="e.g., Frontend Developer, React Engineer, UI Developer"
              />
            </Card.Content>
          </Card>

          <Card>
            <Card.Header>
              <Card.Title>Preferred Locations</Card.Title>
              <Card.Description>
                Specify the cities or regions you are interested in.
              </Card.Description>
            </Card.Header>
            <Card.Content>
              <Input
                placeholder="e.g., San Francisco, New York, Remote"
              />
            </Card.Content>
          </Card>

          <Card>
            <Card.Header>
              <Card.Title>Work Mode</Card.Title>
              <Card.Description>
                Select your preferred work arrangement.
              </Card.Description>
            </Card.Header>
            <Card.Content>
              <div className="flex flex-wrap gap-[var(--spacing-4)]">
                <WorkModeOption label="Remote" />
                <WorkModeOption label="Hybrid" />
                <WorkModeOption label="Onsite" />
              </div>
            </Card.Content>
          </Card>

          <Card>
            <Card.Header>
              <Card.Title>Experience Level</Card.Title>
              <Card.Description>
                Choose the seniority level that matches your profile.
              </Card.Description>
            </Card.Header>
            <Card.Content>
              <div className="flex flex-wrap gap-[var(--spacing-4)]">
                <ExperienceOption label="Entry Level" />
                <ExperienceOption label="Mid Level" />
                <ExperienceOption label="Senior" />
                <ExperienceOption label="Lead" />
                <ExperienceOption label="Executive" />
              </div>
            </Card.Content>
          </Card>

          <div className="pt-[var(--spacing-6)]">
            <Button variant="primary">
              Save Preferences
            </Button>
            <p className="mt-[var(--spacing-4)] text-sm text-[var(--color-muted)]">
              Saving functionality will be implemented in the next step.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function WorkModeOption({ label }) {
  return (
    <button
      type="button"
      className="
        px-[var(--spacing-6)] py-[var(--spacing-4)]
        font-sans text-sm font-medium
        text-[var(--color-foreground)]
        bg-[var(--color-surface)]
        border border-[var(--color-border)]
        rounded-[var(--radius)]
        transition-all duration-[150ms] ease-in-out
        hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]
        focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2
      "
    >
      {label}
    </button>
  )
}

function ExperienceOption({ label }) {
  return (
    <button
      type="button"
      className="
        px-[var(--spacing-4)] py-[var(--spacing-2)]
        font-sans text-sm
        text-[var(--color-foreground)]
        bg-[var(--color-surface)]
        border border-[var(--color-border)]
        rounded-[var(--radius)]
        transition-all duration-[150ms] ease-in-out
        hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]
        focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2
      "
    >
      {label}
    </button>
  )
}

export default Settings
