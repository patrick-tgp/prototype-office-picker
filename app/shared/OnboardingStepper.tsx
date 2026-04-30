const STEPS = ['Party', 'Office', 'Pledge', 'Complete']

interface Props {
  currentStep: number // 1-indexed
}

const OnboardingStepper = ({ currentStep }: Props) => (
  <ol className="flex items-center justify-center gap-2 md:gap-4 list-none p-0 m-0">
    {STEPS.map((label, idx) => {
      const stepNumber = idx + 1
      const isActive = stepNumber === currentStep
      const isComplete = stepNumber < currentStep
      return (
        <li key={label} className="flex items-center gap-2 md:gap-4">
          <div className="flex items-center gap-2">
            <span
              className={[
                'inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-semibold border',
                isActive
                  ? 'bg-indigo-700 text-white border-indigo-700'
                  : isComplete
                  ? 'bg-indigo-200 text-indigo-700 border-indigo-200'
                  : 'bg-white text-indigo-300 border-indigo-200',
              ].join(' ')}
            >
              {stepNumber}
            </span>
            <span
              className={[
                'text-xs md:text-sm font-medium',
                isActive
                  ? 'text-indigo-700'
                  : isComplete
                  ? 'text-indigo-500'
                  : 'text-indigo-300',
              ].join(' ')}
            >
              {label}
            </span>
          </div>
          {idx < STEPS.length - 1 && (
            <span
              className={[
                'w-6 md:w-10 h-px',
                isComplete ? 'bg-indigo-300' : 'bg-indigo-200',
              ].join(' ')}
            />
          )}
        </li>
      )
    })}
  </ol>
)

export default OnboardingStepper
