# Job Notification App - Design System

A premium, cohesive design system foundation for building the Job Notification App. Built with React and Tailwind CSS v4.

## Design Philosophy

- **Calm**: No visual noise, no distractions
- **Intentional**: Every element has a purpose
- **Coherent**: Consistent patterns throughout
- **Confident**: Professional, not flashy

### What We Avoid

- No gradients
- No glassmorphism
- No neon colors
- No animation noise
- No decorative fonts

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see the design system showcase.

## Color System

| Token | Value | Usage |
|-------|-------|-------|
| `--color-background` | #F7F6F3 | Page background (off-white) |
| `--color-surface` | #FFFFFF | Cards, panels |
| `--color-foreground` | #111111 | Primary text |
| `--color-muted` | #6B6B6B | Secondary text |
| `--color-accent` | #8B0000 | Primary actions (deep red) |
| `--color-accent-hover` | #6B0000 | Accent hover state |
| `--color-success` | #2D5A3D | Success states (muted green) |
| `--color-warning` | #8B6914 | Warning states (muted amber) |
| `--color-border` | #E5E3DE | Borders, dividers |

**Rule**: Maximum 4 colors across entire UI.

## Typography

### Fonts

- **Headings**: Playfair Display (serif) - confident, editorial
- **Body**: Inter (sans-serif) - clean, legible
- **Monospace**: SF Mono / Monaco / Inconsolata

### Scale

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| H1 | Playfair Display | 48px | 600 | 1.2 |
| H2 | Playfair Display | 36px | 600 | 1.3 |
| H3 | Playfair Display | 28px | 500 | 1.4 |
| Body | Inter | 16px | 400 | 1.7 |
| Small | Inter | 14px | 400 | 1.5 |
| Caption | Inter | 12px | 500 | 1.4 |

**Rule**: Max width for text blocks is 720px.

## Spacing System

Only use these values:

| Token | Value |
|-------|-------|
| `--spacing-2` | 8px |
| `--spacing-4` | 16px |
| `--spacing-6` | 24px |
| `--spacing-10` | 40px |
| `--spacing-16` | 64px |

**Rule**: Never use random values like 13px or 27px.

## Components

### UI Components

#### Button

```jsx
import { Button } from './components'

<Button variant="primary">Primary Action</Button>
<Button variant="secondary">Secondary Action</Button>
<Button variant="ghost">Ghost Button</Button>

<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

<Button disabled>Disabled</Button>
```

#### Input

```jsx
import { Input } from './components'

<Input 
  label="Email Address"
  placeholder="you@example.com"
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>

<Input 
  label="With Error"
  error="This field is required"
/>
```

#### Card

```jsx
import { Card } from './components'

<Card padding="md">
  <Card.Header>
    <Card.Title>Card Title</Card.Title>
    <Card.Description>Brief description</Card.Description>
  </Card.Header>
  <Card.Content>
    Content goes here
  </Card.Content>
  <Card.Footer>
    <Button>Action</Button>
  </Card.Footer>
</Card>
```

#### Badge

```jsx
import { Badge } from './components'

<Badge variant="default">Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="accent">Accent</Badge>
```

#### Checkbox

```jsx
import { Checkbox } from './components'

<Checkbox 
  label="Accept terms"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>
```

### Layout Components

#### PageLayout

The main layout wrapper that combines all layout sections:

```jsx
import { PageLayout, SecondaryPanel } from './components'

<PageLayout
  appName="Job Notification App"
  currentStep={1}
  totalSteps={5}
  status="in_progress" // 'not_started' | 'in_progress' | 'shipped'
  headline="Page Title"
  subtext="Brief description of this page"
  sidebarContent={<SecondaryPanel.Section>...</SecondaryPanel.Section>}
  proofItems={proofItems}
  onProofChange={handleProofChange}
>
  {/* Main content */}
</PageLayout>
```

#### Individual Layout Components

```jsx
import { 
  TopBar, 
  ContextHeader, 
  PrimaryWorkspace, 
  SecondaryPanel, 
  ProofFooter 
} from './components'

// TopBar
<TopBar 
  appName="Job Notification App"
  currentStep={2}
  totalSteps={5}
  status="in_progress"
/>

// ContextHeader
<ContextHeader
  headline="Large Serif Headline"
  subtext="One-line descriptive subtext"
/>

// PrimaryWorkspace (70% width)
<PrimaryWorkspace>
  {/* Main content cards */}
</PrimaryWorkspace>

// SecondaryPanel (30% width)
<SecondaryPanel>
  <SecondaryPanel.Section title="Section Title">
    Content
  </SecondaryPanel.Section>
</SecondaryPanel>

// ProofFooter
<ProofFooter
  items={[
    { id: 'ui', label: 'UI Built', checked: true },
    { id: 'logic', label: 'Logic Working', checked: false },
  ]}
  onChange={(id) => handleToggle(id)}
/>
```

### Feedback Components

#### ErrorState

```jsx
import { ErrorState } from './components'

<ErrorState
  title="Connection failed"
  message="We couldn't reach the server."
  suggestion="Check your internet connection and try again."
  onRetry={() => retryConnection()}
  retryLabel="Try again"
/>
```

#### EmptyState

```jsx
import { EmptyState } from './components'

<EmptyState
  title="No notifications yet"
  message="New job opportunities will appear here."
  actionLabel="Set up alerts"
  onAction={() => openAlertSettings()}
/>
```

#### PromptBox

```jsx
import { PromptBox } from './components'

<PromptBox
  label="Copyable Code"
  content="npm install job-notification-app"
/>
```

## Global Layout Structure

Every page follows this structure:

```
┌─────────────────────────────────────────────────────────────┐
│ [TopBar]                                                    │
│  Logo          Step X / Y           Status Badge            │
├─────────────────────────────────────────────────────────────┤
│ [ContextHeader]                                             │
│  Large Serif Headline                                       │
│  One-line descriptive subtext                               │
├───────────────────────────────────┬─────────────────────────┤
│ [PrimaryWorkspace] 70%            │ [SecondaryPanel] 30%    │
│                                   │                         │
│  Main content area                │  Step explanation       │
│  Cards, forms, etc.               │  Copyable prompt box    │
│                                   │  Action buttons         │
│                                   │                         │
├───────────────────────────────────┴─────────────────────────┤
│ [ProofFooter]                                               │
│  □ UI Built  □ Logic Working  □ Test Passed  □ Deployed     │
└─────────────────────────────────────────────────────────────┘
```

## Component Rules

| Element | Specification |
|---------|---------------|
| Border radius | 4px everywhere |
| Transitions | 150-200ms ease-in-out |
| Primary button | Solid #8B0000, white text |
| Secondary button | Transparent, accent border |
| Cards | 1px border, no shadow |
| Inputs | 1px border, accent focus ring |

## Interaction Rules

- Transitions: 150-200ms
- Timing function: ease-in-out
- No bounce effects
- No parallax scrolling

## Error & Empty States

### Error States Must:

- Clearly explain what went wrong
- Provide actionable guidance to fix
- Never blame the user

### Empty States Must:

- Describe what should appear
- Guide the user to the next action
- Never leave blank screens

## File Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Badge.jsx
│   │   ├── Checkbox.jsx
│   │   └── index.js
│   ├── layout/
│   │   ├── TopBar.jsx
│   │   ├── ContextHeader.jsx
│   │   ├── PrimaryWorkspace.jsx
│   │   ├── SecondaryPanel.jsx
│   │   ├── ProofFooter.jsx
│   │   ├── PageLayout.jsx
│   │   └── index.js
│   ├── feedback/
│   │   ├── ErrorState.jsx
│   │   ├── EmptyState.jsx
│   │   ├── PromptBox.jsx
│   │   └── index.js
│   └── index.js
├── styles/
│   └── index.css          # Design tokens & global styles
├── App.jsx                # Design system showcase
└── main.jsx
```

## Usage

Import components from the components directory:

```jsx
import { 
  Button, 
  Card, 
  PageLayout,
  ErrorState 
} from './components'
```

Or import from specific categories:

```jsx
import { Button, Card } from './components/ui'
import { PageLayout } from './components/layout'
import { ErrorState } from './components/feedback'
```

## License

Private - Job Notification App
