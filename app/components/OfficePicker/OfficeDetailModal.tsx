'use client'

import { Office } from '../../fixtures/offices'
import Modal from './Modal'

interface Props {
  office: Office | null
  onClose: () => void
  onConfirm: (office: Office) => void
}

const formatSalary = (salary?: number) => {
  if (salary === undefined) return '—'
  if (salary === 0) return 'Unpaid position'
  return `$${salary.toLocaleString()} / year`
}

const formatDate = (iso?: string) => {
  if (!iso) return '—'
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  return date.toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function OfficeDetailModal({ office, onClose, onConfirm }: Props) {
  return (
    <Modal open={!!office} onClose={onClose} title={office?.displayName}>
      {office && (
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            {office.level} · {office.type}
          </div>
          <h2 className="mt-1 font-sfpro text-2xl md:text-3xl font-semibold text-indigo-900">
            {office.displayName}
          </h2>
          <p className="mt-3 text-indigo-600 leading-relaxed">
            {office.description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Election date
              </dt>
              <dd className="mt-1 text-sm font-medium text-indigo-900">
                {formatDate(office.electionDate)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Filing deadline
              </dt>
              <dd className="mt-1 text-sm font-medium text-indigo-900">
                {formatDate(office.filingDeadline)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Term length
              </dt>
              <dd className="mt-1 text-sm font-medium text-indigo-900">
                {office.termLengthYears} years
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Salary
              </dt>
              <dd className="mt-1 text-sm font-medium text-indigo-900">
                {formatSalary(office.salary)}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Race type
              </dt>
              <dd className="mt-1 text-sm font-medium text-indigo-900 capitalize">
                {office.partisanType}
                {office.city ? ` · ${office.city}, ${office.state}` : ` · ${office.state}`}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg border border-indigo-200 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => onConfirm(office)}
              className="inline-flex items-center justify-center rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
            >
              Select this office
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
