'use client'

import { useState } from 'react'
import Modal from './Modal'
import { OfficeLevel } from '../../fixtures/offices'

interface Props {
  open: boolean
  onClose: () => void
  onSubmit: (manual: ManualOffice) => void
}

export interface ManualOffice {
  officeName: string
  level: OfficeLevel | ''
  electionDate: string
  notes: string
}

export default function CantFindOfficeModal({ open, onClose, onSubmit }: Props) {
  const [officeName, setOfficeName] = useState('')
  const [level, setLevel] = useState<OfficeLevel | ''>('')
  const [electionDate, setElectionDate] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState<string | null>(null)

  const reset = () => {
    setOfficeName('')
    setLevel('')
    setElectionDate('')
    setNotes('')
    setError(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!officeName.trim()) {
      setError('Office name is required.')
      return
    }
    onSubmit({
      officeName: officeName.trim(),
      level,
      electionDate,
      notes: notes.trim(),
    })
    reset()
  }

  const labelClass =
    'block text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-1.5'
  const inputClass =
    'block w-full rounded-lg border border-indigo-200 bg-white px-3 py-2.5 text-sm text-indigo-900 placeholder-indigo-300 focus:outline-none focus:border-indigo-500'

  return (
    <Modal
      open={open}
      onClose={() => {
        reset()
        onClose()
      }}
      title="Can't find your office"
    >
      <h2 className="font-sfpro text-2xl md:text-3xl font-semibold text-indigo-900">
        Tell us about your office
      </h2>
      <p className="mt-2 text-sm text-indigo-500">
        Add your office manually and we&apos;ll help you get set up. Our team
        will also look into adding it to the picker for future candidates.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4">
        <div>
          <label htmlFor="manual-office-name" className={labelClass}>
            Office name
          </label>
          <input
            id="manual-office-name"
            type="text"
            placeholder="e.g. Bulverde City Council Place 4"
            value={officeName}
            onChange={(e) => {
              setOfficeName(e.target.value)
              if (error) setError(null)
            }}
            className={inputClass}
          />
          {error && (
            <p className="mt-1 text-xs text-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="manual-level" className={labelClass}>
              Office level
            </label>
            <select
              id="manual-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as OfficeLevel | '')}
              className={inputClass}
            >
              <option value="">Choose…</option>
              <option value="Federal">Federal</option>
              <option value="State">State</option>
              <option value="Local">Local</option>
            </select>
          </div>
          <div>
            <label htmlFor="manual-election-date" className={labelClass}>
              Election date
            </label>
            <input
              id="manual-election-date"
              type="date"
              value={electionDate}
              onChange={(e) => setElectionDate(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="manual-notes" className={labelClass}>
            Anything we should know? (optional)
          </label>
          <textarea
            id="manual-notes"
            rows={3}
            placeholder="e.g. district number, jurisdiction, or how you heard about the seat"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="mt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              reset()
              onClose()
            }}
            className="inline-flex items-center justify-center rounded-lg border border-indigo-200 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
          >
            Submit office
          </button>
        </div>
      </form>
    </Modal>
  )
}
