import { useState } from 'react'
import {
  Button,
  Input,
  Card,
  Badge,
  Checkbox,
  PageLayout,
  SecondaryPanel,
  ErrorState,
  EmptyState,
  PromptBox,
} from './components'

function App() {
  const [proofItems, setProofItems] = useState([
    { id: 'ui', label: 'UI Built', checked: true },
    { id: 'logic', label: 'Logic Working', checked: false },
    { id: 'test', label: 'Test Passed', checked: false },
    { id: 'deployed', label: 'Deployed', checked: false },
  ])

  const [inputValue, setInputValue] = useState('')
  const [checkboxChecked, setCheckboxChecked] = useState(false)

  const handleProofChange = (id) => {
    setProofItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    )
  }

  const sidebarContent = (
    <>
      <SecondaryPanel.Section title="About This Page">
        <p className="text-sm text-[var(--color-muted)] leading-relaxed">
          This is the design system showcase for the Job Notification App. 
          All components follow the established design tokens and principles.
        </p>
      </SecondaryPanel.Section>

      <SecondaryPanel.Section title="Copyable Prompt">
        <PromptBox
          content={`Create a premium SaaS design system with:
- Background: #F7F6F3
- Accent: #8B0000
- Serif headings
- Clean sans-serif body`}
        />
      </SecondaryPanel.Section>

      <SecondaryPanel.Section title="Quick Actions">
        <div className="flex flex-col gap-[var(--spacing-2)]">
          <Button variant="primary" size="sm" className="w-full">
            Primary Action
          </Button>
          <Button variant="secondary" size="sm" className="w-full">
            Secondary Action
          </Button>
        </div>
      </SecondaryPanel.Section>
    </>
  )

  return (
    <PageLayout
      appName="Job Notification App"
      currentStep={1}
      totalSteps={5}
      status="in_progress"
      headline="Design System"
      subtext="A premium, cohesive component library for building the Job Notification App."
      sidebarContent={sidebarContent}
      proofItems={proofItems}
      onProofChange={handleProofChange}
    >
      <div className="flex flex-col gap-[var(--spacing-10)]">
        
        {/* Color Palette */}
        <section>
          <h2 className="font-serif text-2xl font-medium mb-[var(--spacing-6)]">
            Color Palette
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-[var(--spacing-4)]">
            <ColorSwatch color="#F7F6F3" name="Background" />
            <ColorSwatch color="#111111" name="Foreground" textLight />
            <ColorSwatch color="#8B0000" name="Accent" textLight />
            <ColorSwatch color="#6B6B6B" name="Muted" textLight />
            <ColorSwatch color="#2D5A3D" name="Success" textLight />
            <ColorSwatch color="#8B6914" name="Warning" textLight />
            <ColorSwatch color="#E5E3DE" name="Border" />
            <ColorSwatch color="#FFFFFF" name="Surface" border />
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="font-serif text-2xl font-medium mb-[var(--spacing-6)]">
            Typography
          </h2>
          <Card>
            <div className="flex flex-col gap-[var(--spacing-6)]">
              <div>
                <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider">H1 - Playfair Display 48px</span>
                <h1 className="mt-[var(--spacing-2)]">Large Headline</h1>
              </div>
              <div>
                <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider">H2 - Playfair Display 36px</span>
                <h2 className="mt-[var(--spacing-2)]">Section Headline</h2>
              </div>
              <div>
                <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider">H3 - Playfair Display 28px</span>
                <h3 className="mt-[var(--spacing-2)]">Subsection Headline</h3>
              </div>
              <div>
                <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider">Body - Inter 16px</span>
                <p className="mt-[var(--spacing-2)]">
                  This is body text using Inter. It should feel clean, highly legible, 
                  and professional. The line-height is set to 1.7 for comfortable reading.
                </p>
              </div>
              <div>
                <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider">Small - Inter 14px</span>
                <p className="text-sm mt-[var(--spacing-2)]">
                  Smaller text for captions and secondary information.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="font-serif text-2xl font-medium mb-[var(--spacing-6)]">
            Buttons
          </h2>
          <Card>
            <div className="flex flex-col gap-[var(--spacing-6)]">
              <div>
                <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-[var(--spacing-4)] block">Variants</span>
                <div className="flex flex-wrap gap-[var(--spacing-4)]">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
              </div>
              <div>
                <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-[var(--spacing-4)] block">Sizes</span>
                <div className="flex flex-wrap items-center gap-[var(--spacing-4)]">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>
              <div>
                <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-[var(--spacing-4)] block">States</span>
                <div className="flex flex-wrap gap-[var(--spacing-4)]">
                  <Button>Default</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Inputs */}
        <section>
          <h2 className="font-serif text-2xl font-medium mb-[var(--spacing-6)]">
            Inputs
          </h2>
          <Card>
            <div className="flex flex-col gap-[var(--spacing-6)] max-w-md">
              <Input
                label="Default Input"
                placeholder="Enter your email"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <Input
                label="With Error"
                placeholder="Enter your email"
                error="This email is already registered"
              />
              <Input
                label="Disabled"
                placeholder="Cannot edit"
                disabled
              />
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section>
          <h2 className="font-serif text-2xl font-medium mb-[var(--spacing-6)]">
            Cards
          </h2>
          <div className="grid gap-[var(--spacing-4)]">
            <Card>
              <Card.Header>
                <Card.Title>Card Title</Card.Title>
                <Card.Description>
                  A brief description of what this card contains.
                </Card.Description>
              </Card.Header>
              <Card.Content>
                <p className="text-[var(--color-muted)]">
                  Card content goes here. Cards have subtle borders, no shadows, 
                  and consistent padding.
                </p>
              </Card.Content>
              <Card.Footer>
                <Button variant="secondary" size="sm">Cancel</Button>
                <Button size="sm">Confirm</Button>
              </Card.Footer>
            </Card>
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 className="font-serif text-2xl font-medium mb-[var(--spacing-6)]">
            Badges
          </h2>
          <Card>
            <div className="flex flex-wrap gap-[var(--spacing-4)]">
              <Badge variant="default">Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="accent">Accent</Badge>
            </div>
          </Card>
        </section>

        {/* Checkbox */}
        <section>
          <h2 className="font-serif text-2xl font-medium mb-[var(--spacing-6)]">
            Checkbox
          </h2>
          <Card>
            <div className="flex flex-col gap-[var(--spacing-4)]">
              <Checkbox
                label="Unchecked state"
                checked={false}
                onChange={() => {}}
              />
              <Checkbox
                label="Checked state"
                checked={true}
                onChange={() => {}}
              />
              <Checkbox
                label="Interactive checkbox"
                checked={checkboxChecked}
                onChange={(e) => setCheckboxChecked(e.target.checked)}
              />
              <Checkbox
                label="Disabled checkbox"
                checked={false}
                disabled
              />
            </div>
          </Card>
        </section>

        {/* Feedback States */}
        <section>
          <h2 className="font-serif text-2xl font-medium mb-[var(--spacing-6)]">
            Feedback States
          </h2>
          <div className="grid gap-[var(--spacing-4)]">
            <Card padding="sm">
              <ErrorState
                title="Connection failed"
                message="We couldn't reach the server. This might be a temporary issue."
                suggestion="Check your internet connection and try again."
                onRetry={() => alert('Retrying...')}
              />
            </Card>
            <Card padding="sm">
              <EmptyState
                title="No notifications yet"
                message="When new job opportunities match your criteria, they'll appear here."
                actionLabel="Set up alerts"
                onAction={() => alert('Setting up alerts...')}
              />
            </Card>
          </div>
        </section>

        {/* Spacing Reference */}
        <section>
          <h2 className="font-serif text-2xl font-medium mb-[var(--spacing-6)]">
            Spacing Scale
          </h2>
          <Card>
            <div className="flex flex-col gap-[var(--spacing-4)]">
              <SpacingDemo size="8px" token="--spacing-2" />
              <SpacingDemo size="16px" token="--spacing-4" />
              <SpacingDemo size="24px" token="--spacing-6" />
              <SpacingDemo size="40px" token="--spacing-10" />
              <SpacingDemo size="64px" token="--spacing-16" />
            </div>
          </Card>
        </section>

      </div>
    </PageLayout>
  )
}

function ColorSwatch({ color, name, textLight = false, border = false }) {
  return (
    <div className="flex flex-col">
      <div
        className={`
          h-[var(--spacing-16)] 
          rounded-[var(--radius)]
          ${border ? 'border border-[var(--color-border)]' : ''}
        `}
        style={{ backgroundColor: color }}
      />
      <span className="mt-[var(--spacing-2)] text-sm font-medium">{name}</span>
      <span className="text-xs text-[var(--color-muted)]">{color}</span>
    </div>
  )
}

function SpacingDemo({ size, token }) {
  return (
    <div className="flex items-center gap-[var(--spacing-4)]">
      <div
        className="bg-[var(--color-accent)] rounded-[var(--radius)]"
        style={{ width: size, height: '24px' }}
      />
      <span className="text-sm font-mono">{size}</span>
      <span className="text-sm text-[var(--color-muted)]">{token}</span>
    </div>
  )
}

export default App
