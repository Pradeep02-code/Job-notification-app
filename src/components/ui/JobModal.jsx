import { useEffect } from 'react'
import { Badge, Button } from './index'

function JobModal({ job, isOpen, onClose, onSave, isSaved }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen || !job) return null

  const postedText = job.postedDaysAgo === 0 
    ? 'Today' 
    : job.postedDaysAgo === 1 
      ? '1 day ago' 
      : `${job.postedDaysAgo} days ago`

  const sourceVariant = {
    LinkedIn: 'accent',
    Naukri: 'success',
    Indeed: 'warning',
  }[job.source] || 'default'

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-[var(--spacing-4)]"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[var(--color-foreground)] opacity-50" />
      
      <div 
        className="
          relative
          w-full max-w-2xl max-h-[90vh]
          bg-[var(--color-surface)]
          border border-[var(--color-border)]
          rounded-[var(--radius)]
          overflow-hidden
          flex flex-col
        "
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-[var(--spacing-6)] border-b border-[var(--color-border)]">
          <div className="flex items-start justify-between gap-[var(--spacing-4)]">
            <div className="flex-1">
              <div className="flex items-center gap-[var(--spacing-4)] mb-[var(--spacing-2)]">
                <h2 className="font-serif text-2xl font-semibold text-[var(--color-foreground)]">
                  {job.title}
                </h2>
                <Badge variant={sourceVariant}>{job.source}</Badge>
              </div>
              <p className="font-sans text-lg text-[var(--color-foreground)]">
                {job.company}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-[var(--spacing-2)] text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-[var(--spacing-6)]">
          <div className="flex flex-wrap gap-[var(--spacing-6)] mb-[var(--spacing-6)] text-sm text-[var(--color-muted)]">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              {job.location}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
              </svg>
              {job.mode}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
              </svg>
              {job.experience}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {postedText}
            </span>
          </div>

          <div className="mb-[var(--spacing-6)]">
            <span className="font-sans text-xl font-medium text-[var(--color-foreground)]">
              {job.salaryRange}
            </span>
          </div>

          <div className="mb-[var(--spacing-6)]">
            <h3 className="font-serif text-lg font-medium text-[var(--color-foreground)] mb-[var(--spacing-4)]">
              Description
            </h3>
            <p className="font-sans text-base text-[var(--color-muted)] leading-relaxed">
              {job.description}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium text-[var(--color-foreground)] mb-[var(--spacing-4)]">
              Skills Required
            </h3>
            <div className="flex flex-wrap gap-[var(--spacing-2)]">
              {job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="
                    px-[var(--spacing-4)] py-[var(--spacing-2)]
                    text-sm
                    text-[var(--color-foreground)]
                    bg-[var(--color-background)]
                    border border-[var(--color-border)]
                    rounded-[var(--radius)]
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-[var(--spacing-6)] border-t border-[var(--color-border)] flex items-center justify-end gap-[var(--spacing-4)]">
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button 
            variant={isSaved ? "secondary" : "secondary"} 
            onClick={onSave}
          >
            {isSaved ? 'Saved' : 'Save Job'}
          </Button>
          <Button 
            variant="primary" 
            onClick={() => window.open(job.applyUrl, '_blank')}
          >
            Apply Now
          </Button>
        </div>
      </div>
    </div>
  )
}

export default JobModal
