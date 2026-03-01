import { Outlet } from 'react-router-dom'
import Navigation from './Navigation'

function AppShell() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Navigation />
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default AppShell
