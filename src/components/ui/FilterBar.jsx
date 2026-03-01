import { Input } from './index'

function FilterBar({ 
  filters, 
  onFilterChange,
  locations,
  modes,
  experiences,
  sources,
}) {
  const selectStyles = `
    px-[var(--spacing-4)] py-[calc(var(--spacing-2)*1.5)]
    font-sans text-sm
    text-[var(--color-foreground)]
    bg-[var(--color-surface)]
    border border-[var(--color-border)]
    rounded-[var(--radius)]
    transition-all duration-[150ms] ease-in-out
    focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]
    cursor-pointer
  `

  return (
    <div className="
      bg-[var(--color-surface)]
      border border-[var(--color-border)]
      rounded-[var(--radius)]
      p-[var(--spacing-6)]
      mb-[var(--spacing-6)]
    ">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-[var(--spacing-4)]">
        <div className="xl:col-span-2">
          <Input
            placeholder="Search by title or company..."
            value={filters.keyword}
            onChange={(e) => onFilterChange('keyword', e.target.value)}
          />
        </div>

        <select
          className={selectStyles}
          value={filters.location}
          onChange={(e) => onFilterChange('location', e.target.value)}
        >
          <option value="">All Locations</option>
          {locations.map((location) => (
            <option key={location} value={location}>{location}</option>
          ))}
        </select>

        <select
          className={selectStyles}
          value={filters.mode}
          onChange={(e) => onFilterChange('mode', e.target.value)}
        >
          <option value="">All Modes</option>
          {modes.map((mode) => (
            <option key={mode} value={mode}>{mode}</option>
          ))}
        </select>

        <select
          className={selectStyles}
          value={filters.experience}
          onChange={(e) => onFilterChange('experience', e.target.value)}
        >
          <option value="">All Experience</option>
          {experiences.map((exp) => (
            <option key={exp} value={exp}>{exp}</option>
          ))}
        </select>

        <select
          className={selectStyles}
          value={filters.source}
          onChange={(e) => onFilterChange('source', e.target.value)}
        >
          <option value="">All Sources</option>
          {sources.map((source) => (
            <option key={source} value={source}>{source}</option>
          ))}
        </select>
      </div>

      <div className="mt-[var(--spacing-4)] flex items-center justify-between">
        <select
          className={`${selectStyles} w-auto`}
          value={filters.sort}
          onChange={(e) => onFilterChange('sort', e.target.value)}
        >
          <option value="latest">Sort: Latest First</option>
          <option value="oldest">Sort: Oldest First</option>
          <option value="company">Sort: Company A-Z</option>
        </select>

        {(filters.keyword || filters.location || filters.mode || filters.experience || filters.source) && (
          <button
            onClick={() => onFilterChange('reset')}
            className="
              font-sans text-sm
              text-[var(--color-accent)]
              hover:underline
              transition-colors duration-[150ms]
            "
          >
            Clear all filters
          </button>
        )}
      </div>
    </div>
  )
}

export default FilterBar
