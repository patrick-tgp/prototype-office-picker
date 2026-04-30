'use client'

import { Office } from '../../fixtures/offices'
import OfficeRow from './OfficeRow'

interface Props {
  offices: Office[]
  totalForZip: number
  searchQuery: string
  onSelectOffice: (office: Office) => void
  onCantFind: () => void
}

export default function ResultsList({
  offices,
  totalForZip,
  searchQuery,
  onSelectOffice,
  onCantFind,
}: Props) {
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-indigo-500">
          Showing{' '}
          <span className="font-semibold text-indigo-700">{offices.length}</span>{' '}
          of <span className="font-semibold text-indigo-700">{totalForZip}</span>{' '}
          offices
        </div>
        <button
          type="button"
          onClick={onCantFind}
          className="text-xs font-semibold text-indigo-700 underline hover:no-underline"
        >
          I can&apos;t find my office
        </button>
      </div>

      {offices.length === 0 ? (
        <div className="rounded-lg border border-dashed border-indigo-200 bg-indigo-50/40 px-4 py-8 text-center">
          <div className="font-sfpro font-semibold text-indigo-700">
            No offices match your filters
            {searchQuery ? ` and search for "${searchQuery}"` : ''}.
          </div>
          <p className="mt-1 text-sm text-indigo-500">
            Try removing a filter, clearing your search, or let us know your
            office is missing.
          </p>
          <button
            type="button"
            onClick={onCantFind}
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
          >
            I can&apos;t find my office
          </button>
        </div>
      ) : (
        <ul className="grid gap-2 list-none p-0 m-0">
          {offices.map((o) => (
            <li key={o.id}>
              <OfficeRow
                office={o}
                searchQuery={searchQuery}
                onSelect={() => onSelectOffice(o)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
