import { useState, useMemo, useEffect } from 'react'
import { JobCard, JobModal, FilterBar, EmptyState } from '../components'
import jobs, { locations, modes, experiences, sources } from '../data/jobs'

function Dashboard() {
  const [filters, setFilters] = useState({
    keyword: '',
    location: '',
    mode: '',
    experience: '',
    source: '',
    sort: 'latest',
  })
  
  const [selectedJob, setSelectedJob] = useState(null)
  const [savedJobs, setSavedJobs] = useState(() => {
    const saved = localStorage.getItem('savedJobs')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs))
  }, [savedJobs])

  const handleFilterChange = (key, value) => {
    if (key === 'reset') {
      setFilters({
        keyword: '',
        location: '',
        mode: '',
        experience: '',
        source: '',
        sort: 'latest',
      })
    } else {
      setFilters(prev => ({ ...prev, [key]: value }))
    }
  }

  const handleSaveJob = (jobId) => {
    setSavedJobs(prev => {
      if (prev.includes(jobId)) {
        return prev.filter(id => id !== jobId)
      }
      return [...prev, jobId]
    })
  }

  const filteredJobs = useMemo(() => {
    let result = [...jobs]

    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase()
      result = result.filter(
        job => 
          job.title.toLowerCase().includes(keyword) ||
          job.company.toLowerCase().includes(keyword)
      )
    }

    if (filters.location) {
      result = result.filter(job => job.location === filters.location)
    }

    if (filters.mode) {
      result = result.filter(job => job.mode === filters.mode)
    }

    if (filters.experience) {
      result = result.filter(job => job.experience === filters.experience)
    }

    if (filters.source) {
      result = result.filter(job => job.source === filters.source)
    }

    switch (filters.sort) {
      case 'latest':
        result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo)
        break
      case 'oldest':
        result.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo)
        break
      case 'company':
        result.sort((a, b) => a.company.localeCompare(b.company))
        break
      default:
        break
    }

    return result
  }, [filters])

  return (
    <div className="px-[var(--spacing-6)] py-[var(--spacing-10)]">
      <div className="max-w-6xl mx-auto">
        <header className="mb-[var(--spacing-6)]">
          <h1 className="font-serif text-4xl font-semibold text-[var(--color-foreground)] mb-[var(--spacing-2)]">
            Dashboard
          </h1>
          <p className="font-sans text-base text-[var(--color-muted)]">
            {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} matching your criteria
          </p>
        </header>

        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          locations={locations}
          modes={modes}
          experiences={experiences}
          sources={sources}
        />

        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--spacing-4)]">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onView={() => setSelectedJob(job)}
                onSave={() => handleSaveJob(job.id)}
                isSaved={savedJobs.includes(job.id)}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No jobs match your search"
            message="Try adjusting your filters or search terms to find more opportunities."
            actionLabel="Clear Filters"
            onAction={() => handleFilterChange('reset')}
          />
        )}

        <JobModal
          job={selectedJob}
          isOpen={!!selectedJob}
          onClose={() => setSelectedJob(null)}
          onSave={() => selectedJob && handleSaveJob(selectedJob.id)}
          isSaved={selectedJob ? savedJobs.includes(selectedJob.id) : false}
        />
      </div>
    </div>
  )
}

export default Dashboard
