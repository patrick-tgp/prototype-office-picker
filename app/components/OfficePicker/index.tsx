'use client'

import { useMemo, useState } from 'react'
import {
  KNOWN_ZIPS,
  Office,
  OfficeLevel,
  getOfficesForZip,
  getYearsForZip,
} from '../../fixtures/offices'
import FilterBar from './FilterBar'
import ResultsList from './ResultsList'
import OfficeDetailModal from './OfficeDetailModal'
import CantFindOfficeModal, { ManualOffice } from './CantFindOfficeModal'
import SelectionConfirmation from './SelectionConfirmation'

const matchesSearch = (office: Office, q: string): boolean => {
  if (!q) return true
  const needle = q.toLowerCase()
  return (
    office.displayName.toLowerCase().includes(needle) ||
    office.type.toLowerCase().includes(needle) ||
    office.description.toLowerCase().includes(needle)
  )
}

export default function OfficePicker() {
  const [zipInput, setZipInput] = useState('')
  const [submittedZip, setSubmittedZip] = useState<string | null>(null)
  const [zipError, setZipError] = useState<string | null>(null)

  const [year, setYear] = useState<number | null>(null)
  const [level, setLevel] = useState<OfficeLevel | null>(null)
  const [type, setType] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const [previewOffice, setPreviewOffice] = useState<Office | null>(null)
  const [confirmedOffice, setConfirmedOffice] = useState<Office | null>(null)
  const [cantFindOpen, setCantFindOpen] = useState(false)
  const [manualSubmission, setManualSubmission] = useState<ManualOffice | null>(
    null,
  )

  const handleZipSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = zipInput.trim()
    if (!/^\d{5}$/.test(trimmed)) {
      setZipError('Enter a 5-digit ZIP code.')
      return
    }
    setZipError(null)
    setSubmittedZip(trimmed)
    const years = getYearsForZip(trimmed)
    setYear(years[0] ?? null)
    setLevel(null)
    setType(null)
    setSearchQuery('')
    setConfirmedOffice(null)
    setManualSubmission(null)
  }

  const knownEntry =
    submittedZip ? KNOWN_ZIPS.find((k) => k.zip === submittedZip) : null
  const officesForZip = submittedZip ? getOfficesForZip(submittedZip) : []
  const hasOffices = officesForZip.length > 0

  const filteredOffices = useMemo(() => {
    if (!submittedZip || !hasOffices || year === null) return []
    return officesForZip
      .filter((o) => o.electionYear === year)
      .filter((o) => (level ? o.level === level : true))
      .filter((o) => (type ? o.type === type : true))
      .filter((o) => matchesSearch(o, searchQuery))
      .sort((a, b) => a.displayName.localeCompare(b.displayName))
  }, [officesForZip, hasOffices, submittedZip, year, level, type, searchQuery])

  const totalForYear = useMemo(() => {
    if (year === null) return 0
    return officesForZip.filter((o) => o.electionYear === year).length
  }, [officesForZip, year])

  if (confirmedOffice) {
    return (
      <SelectionConfirmation
        office={confirmedOffice}
        onChange={() => setConfirmedOffice(null)}
      />
    )
  }

  return (
    <div>
      <h1 className="font-sfpro text-3xl md:text-4xl font-semibold text-indigo-700">
        What office are you running for?
      </h1>
      <p className="mt-3 font-outfit text-indigo-500">
        Enter your ZIP code to see the offices on your ballot. We&apos;ll guide
        you through the rest.
      </p>

      <form onSubmit={handleZipSubmit} className="mt-6">
        <label
          htmlFor="zip-input"
          className="block text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-2"
        >
          ZIP code
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="zip-input"
            inputMode="numeric"
            pattern="\d*"
            maxLength={5}
            placeholder="78258"
            value={zipInput}
            onChange={(e) => {
              const next = e.target.value.replace(/\D/g, '').slice(0, 5)
              setZipInput(next)
              if (zipError) setZipError(null)
            }}
            className={[
              'flex-1 rounded-lg border bg-white px-4 py-3 text-lg font-medium text-indigo-900 placeholder-indigo-300 focus:outline-none',
              zipError
                ? 'border-error focus:border-error'
                : 'border-indigo-200 focus:border-indigo-500',
            ].join(' ')}
            aria-invalid={!!zipError}
            aria-describedby={zipError ? 'zip-error' : undefined}
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-700 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors"
          >
            {submittedZip ? 'Update' : 'Find offices'}
          </button>
        </div>
        {zipError && (
          <p id="zip-error" className="mt-2 text-sm text-error" role="alert">
            {zipError}
          </p>
        )}
      </form>

      {submittedZip && hasOffices && knownEntry && (
        <div className="mt-6 rounded-lg border border-success-light bg-success-background px-4 py-3">
          <div className="text-sm text-success-dark">
            <span className="font-semibold">
              {knownEntry.city}, {knownEntry.state} {submittedZip}
            </span>
            <span className="ml-2 text-success-dark/80">
              {officesForZip.length} offices on your ballot
            </span>
          </div>
        </div>
      )}

      {submittedZip && !hasOffices && (
        <div className="mt-6 rounded-lg border border-warning-light bg-warning-background px-4 py-4">
          <div className="text-sm font-semibold text-warning-dark">
            We don&apos;t have offices for ZIP {submittedZip} yet
          </div>
          <p className="mt-1 text-sm text-warning-dark/80">
            Try a different ZIP, or let us know your office is missing and
            we&apos;ll add it.
          </p>
          <button
            type="button"
            onClick={() => setCantFindOpen(true)}
            className="mt-3 text-sm font-semibold text-indigo-700 underline hover:no-underline"
          >
            I can&apos;t find my office
          </button>
        </div>
      )}

      {manualSubmission && (
        <div className="mt-6 rounded-lg border border-success-light bg-success-background px-4 py-3 text-sm text-success-dark">
          Got it — we received <span className="font-semibold">{manualSubmission.officeName}</span>{' '}
          and our team will follow up.
        </div>
      )}

      {submittedZip && hasOffices && year !== null && (
        <>
          <FilterBar
            zip={submittedZip}
            year={year}
            level={level}
            type={type}
            searchQuery={searchQuery}
            onYearChange={(y) => {
              setYear(y)
              setLevel(null)
              setType(null)
            }}
            onLevelChange={(l) => {
              setLevel(l)
              setType(null)
            }}
            onTypeChange={setType}
            onSearchChange={setSearchQuery}
          />

          <ResultsList
            offices={filteredOffices}
            totalForZip={totalForYear}
            searchQuery={searchQuery}
            onSelectOffice={setPreviewOffice}
            onCantFind={() => setCantFindOpen(true)}
          />
        </>
      )}

      <OfficeDetailModal
        office={previewOffice}
        onClose={() => setPreviewOffice(null)}
        onConfirm={(o) => {
          setConfirmedOffice(o)
          setPreviewOffice(null)
        }}
      />

      <CantFindOfficeModal
        open={cantFindOpen}
        onClose={() => setCantFindOpen(false)}
        onSubmit={(manual) => {
          setManualSubmission(manual)
          setCantFindOpen(false)
        }}
      />
    </div>
  )
}
