import React from 'react'
import MaxWidth from './MaxWidth'
import Paper from './Paper'
import OnboardingStepper from './OnboardingStepper'

interface Props {
  children: React.ReactNode
  currentStep?: number
}

const OnboardingLayout = ({ children, currentStep = 2 }: Props) => (
  <div className="bg-indigo-100 min-h-[calc(100vh-60px)]">
    <MaxWidth>
      <div className="flex flex-col items-center">
        <div className="w-full pt-6 pb-2">
          <OnboardingStepper currentStep={currentStep} />
        </div>
        <div className="grid mt-4 mb-32 max-w-2xl w-[85vw]">
          <Paper>
            <div className="p-4 md:p-6 lg:p-8">{children}</div>
          </Paper>
        </div>
      </div>
    </MaxWidth>
  </div>
)

export default OnboardingLayout
