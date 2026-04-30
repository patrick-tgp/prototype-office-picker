'use client'

import { Office } from '../../fixtures/offices'

interface Props {
  office: Office
  onChange: () => void
}

export default function SelectionConfirmation({ office, onChange }: Props) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <span
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-success-background text-success-dark shrink-0"
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M5 10l3.5 3.5L15 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div>
          <h1 className="font-sfpro text-2xl md:text-3xl font-semibold text-indigo-900">
            Office selected
          </h1>
          <p className="mt-1 text-sm text-indigo-500">
            Nice. Here&apos;s what you&apos;re running for:
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/40 p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
          {office.level} · {office.type}
        </div>
        <div className="mt-1 font-sfpro text-xl font-semibold text-indigo-900">
          {office.displayName}
        </div>
        <div className="mt-1 text-sm text-indigo-500">
          {office.city ? `${office.city}, ${office.state}` : office.state} ·
          Election {new Date(office.electionDate).getUTCFullYear()}
        </div>
      </div>

      <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-between gap-3">
        <button
          type="button"
          onClick={onChange}
          className="inline-flex items-center justify-center rounded-lg border border-indigo-200 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
        >
          Change office
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg bg-indigo-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          Continue to next step
        </button>
      </div>
    </div>
  )
}
