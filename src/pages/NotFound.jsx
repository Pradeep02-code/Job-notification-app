import { Link } from 'react-router-dom'
import { Button } from '../components'

function NotFound() {
  return (
    <div className="px-[var(--spacing-6)] py-[var(--spacing-16)]">
      <div className="max-w-[var(--max-content-width)] mx-auto text-center">
        <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-4)]">
          Page Not Found
        </h1>
        <p className="font-sans text-base text-[var(--color-muted)] leading-relaxed mb-[var(--spacing-10)]">
          The page you are looking for does not exist.
        </p>
        <Link to="/">
          <Button variant="secondary">
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default NotFound
