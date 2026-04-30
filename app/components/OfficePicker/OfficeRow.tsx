'use client'

import { Office } from '../../fixtures/offices'
import { highlightMatch } from './highlightMatch'

interface Props {
  office: Office
  searchQuery: string
  onSelect: () => void
}

const levelBadgeClass: Record<string, string> = {
  Federal: 'bg-purple-50 text-purple-700 border-purple-100',
  State: 'bg-blue-50 text-blue-700 border-blue-100',
  Local: 'bg-green-50 text-green-700 border-green-100',
}

export default function OfficeRow({ office, searchQuery, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="w-full text-left rounded-lg border border-indigo-100 bg-white px-4 py-3 hover:border-indigo-300 hover:bg-indigo-50/40 focus:outline-none focus:border-indigo-500 transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-sfpro font-semibold text-indigo-900">
            {highlightMatch(office.displayName, searchQuery)}
          </div>
          <div className="mt-1 text-xs text-indigo-400">
            {office.type}
            {office.city ? ` · ${office.city}, ${office.state}` : ` · ${office.state}`}
          </div>
        </div>
        <span
          className={[
            'shrink-0 inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full border',
            levelBadgeClass[office.level],
          ].join(' ')}
        >
          {office.level}
        </span>
      </div>
    </button>
  )
}
