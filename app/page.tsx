import OnboardingLayout from './shared/OnboardingLayout'
import OfficePicker from './components/OfficePicker'

export default function Home() {
  return (
    <OnboardingLayout currentStep={2}>
      <OfficePicker />
    </OnboardingLayout>
  )
}
