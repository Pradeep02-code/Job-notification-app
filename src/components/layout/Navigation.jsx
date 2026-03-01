import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/saved', label: 'Saved' },
  { to: '/digest', label: 'Digest' },
  { to: '/settings', label: 'Settings' },
  { to: '/proof', label: 'Proof' },
]

function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const linkBaseStyles = `
    font-sans text-sm font-medium
    text-[var(--color-foreground)]
    py-[var(--spacing-2)]
    border-b-2 border-transparent
    transition-colors duration-[150ms] ease-in-out
  `

  const activeLinkStyles = 'border-b-2 border-[var(--color-accent)] text-[var(--color-accent)]'

  return (
    <nav className="bg-[var(--color-surface)] border-b border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-[var(--spacing-6)]">
        <div className="flex items-center justify-between h-[var(--topbar-height)]">
          
          <NavLink 
            to="/" 
            className="font-serif text-lg font-medium text-[var(--color-foreground)]"
          >
            Job Notification App
          </NavLink>

          <div className="hidden md:flex items-center gap-[var(--spacing-10)]">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `${linkBaseStyles} ${isActive ? activeLinkStyles : 'hover:text-[var(--color-muted)]'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-[var(--spacing-2)] text-[var(--color-foreground)]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--color-border)] py-[var(--spacing-4)]">
            <div className="flex flex-col gap-[var(--spacing-2)]">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `font-sans text-base py-[var(--spacing-2)] px-[var(--spacing-4)] rounded-[var(--radius)] transition-colors duration-[150ms] ease-in-out ${
                      isActive
                        ? 'text-[var(--color-accent)] bg-[color-mix(in_srgb,var(--color-accent)_5%,transparent)]'
                        : 'text-[var(--color-foreground)] hover:bg-[var(--color-border)]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
