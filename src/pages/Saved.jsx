import { useState, useEffect } from 'react'
import { JobCard, JobModal, EmptyState } from '../components'
import jobs from '../data/jobs'

function Saved() {
  const [savedJobIds, setSavedJobIds] = useState(() => {
    const saved = localStorage.getItem('savedJobs')
    return saved ? JSON.parse(saved) : []
  })
  
  const [selectedJob, setSelectedJob] = useState(null)

  useEffect(() => {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobIds))
  }, [savedJobIds])

  const savedJobs = jobs.filter(job => savedJobIds.includes(job.id))

  const handleRemoveJob = (jobId) => {
    setSavedJobIds(prev => prev.filter(id => id !== jobId))
  }

  return (
    <div className="px-[var(--spacing-6)] py-[var(--spacing-10)]">
      <div className="max-w-6xl mx-auto">
        <header className="mb-[var(--spacing-10)]">
          <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-2)]">
            Saved Jobs
          </h1>
          <p className="font-sans text-base text-[var(--color-muted)]">
            {savedJobs.length > 0 
              ? `${savedJobs.length} job${savedJobs.length !== 1 ? 's' : ''} saved for later`
              : 'Jobs you have bookmarked for later review.'
            }
          </p>
        </header>

        {savedJobs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--spacing-4)]">
            {savedJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onView={() => setSelectedJob(job)}
                onSave={() => handleRemoveJob(job.id)}
                isSaved={true}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No saved jobs yet"
            message="When you find jobs worth revisiting, save them here. Your bookmarked opportunities will be organized and easy to access."
          />
        )}

        <JobModal
          job={selectedJob}
          isOpen={!!selectedJob}
          onClose={() => setSelectedJob(null)}
          onSave={() => selectedJob && handleRemoveJob(selectedJob.id)}
          isSaved={true}
        />
      </div>
    </div>
  )
}

export default Saved
