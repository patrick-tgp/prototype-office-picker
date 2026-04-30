'use client'

import {
  OfficeLevel,
  getYearsForZip,
  getLevelsForZipYear,
  getTypesForZipYearLevel,
} from '../../fixtures/offices'

interface Props {
  zip: string
  year: number | null
  level: OfficeLevel | null
  type: string | null
  searchQuery: string
  onYearChange: (year: number) => void
  onLevelChange: (level: OfficeLevel | null) => void
  onTypeChange: (type: string | null) => void
  onSearchChange: (q: string) => void
}

const selectClass =
  'block w-full rounded-lg border border-indigo-200 bg-white px-3 py-2.5 text-sm font-medium text-indigo-900 focus:outline-none focus:border-indigo-500'

const labelClass =
  'block text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-1.5'

export default function FilterBar({
  zip,
  year,
  level,
  type,
  searchQuery,
  onYearChange,
  onLevelChange,
  onTypeChange,
  onSearchChange,
}: Props) {
  const years = getYearsForZip(zip)
  const levels = year !== null ? getLevelsForZipYear(zip, year) : []
  const types =
    year !== null && level !== null
      ? getTypesForZipYearLevel(zip, year, level)
      : []

  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label htmlFor="filter-year" className={labelClass}>
          Election year
        </label>
        <select
          id="filter-year"
          className={selectClass}
          value={year ?? ''}
          onChange={(e) => onYearChange(Number(e.target.value))}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-level" className={labelClass}>
          Office level
        </label>
        <select
          id="filter-level"
          className={selectClass}
          value={level ?? ''}
          onChange={(e) =>
            onLevelChange(e.target.value ? (e.target.value as OfficeLevel) : null)
          }
        >
          <option value="">All levels</option>
          {levels.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-type" className={labelClass}>
          Office type
        </label>
        <select
          id="filter-type"
          className={selectClass}
          value={type ?? ''}
          onChange={(e) => onTypeChange(e.target.value || null)}
          disabled={level === null}
        >
          <option value="">{level === null ? 'Pick a level first' : 'All types'}</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-3">
        <label htmlFor="filter-search" className={labelClass}>
          Search by office name
        </label>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400"
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2" />
            <path
              d="M14 14l3 3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            id="filter-search"
            type="text"
            placeholder="e.g. school board, sheriff, district 21…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="block w-full rounded-lg border border-indigo-200 bg-white pl-10 pr-3 py-2.5 text-sm font-medium text-indigo-900 placeholder-indigo-300 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>
    </div>
  )
}
