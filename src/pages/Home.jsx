import { useNavigate } from 'react-router-dom'
import { Button } from '../components'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-[calc(100vh-var(--topbar-height))] flex items-center justify-center px-[var(--spacing-6)]">
      <div className="max-w-[var(--max-content-width)] text-center">
        <h1 className="font-serif text-4xl md:text-[56px] font-semibold text-[var(--color-foreground)] leading-tight mb-[var(--spacing-6)]">
          Stop Missing The Right Jobs.
        </h1>
        
        <p className="font-sans text-lg md:text-xl text-[var(--color-muted)] leading-relaxed mb-[var(--spacing-10)]">
          Precision-matched job discovery delivered daily at 9AM.
        </p>
        
        <Button 
          variant="primary" 
          size="lg"
          onClick={() => navigate('/settings')}
        >
          Start Tracking
        </Button>
      </div>
    </div>
  )
}

export default Home
