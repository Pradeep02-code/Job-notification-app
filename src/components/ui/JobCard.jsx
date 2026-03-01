import { Badge, Button } from './index'

function JobCard({ job, onView, onSave, isSaved }) {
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
    <div className="
      bg-[var(--color-surface)]
      border border-[var(--color-border)]
      rounded-[var(--radius)]
      p-[var(--spacing-6)]
      transition-all duration-[150ms] ease-in-out
      hover:border-[var(--color-muted)]
    ">
      <div className="flex items-start justify-between gap-[var(--spacing-4)] mb-[var(--spacing-4)]">
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-xl font-medium text-[var(--color-foreground)] mb-[var(--spacing-2)] truncate">
            {job.title}
          </h3>
          <p className="font-sans text-base text-[var(--color-foreground)]">
            {job.company}
          </p>
        </div>
        <Badge variant={sourceVariant}>{job.source}</Badge>
      </div>

      <div className="flex flex-wrap gap-[var(--spacing-4)] mb-[var(--spacing-4)] text-sm text-[var(--color-muted)]">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          {job.location}
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
          </svg>
          {job.mode}
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
          </svg>
          {job.experience}
        </span>
      </div>

      <div className="mb-[var(--spacing-4)]">
        <span className="font-sans text-base font-medium text-[var(--color-foreground)]">
          {job.salaryRange}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-[var(--color-muted)]">{postedText}</span>
        
        <div className="flex items-center gap-[var(--spacing-2)]">
          <Button variant="ghost" size="sm" onClick={onView}>
            View
          </Button>
          <Button 
            variant={isSaved ? "primary" : "secondary"} 
            size="sm" 
            onClick={onSave}
          >
            {isSaved ? 'Saved' : 'Save'}
          </Button>
          <Button 
            variant="primary" 
            size="sm" 
            onClick={() => window.open(job.applyUrl, '_blank')}
          >
            Apply
          </Button>
        </div>
      </div>
    </div>
  )
}

export default JobCard
