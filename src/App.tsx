import { Footer } from './components/layout/Footer'
import { HeroSection } from './sections/HeroSection'
import { AudienceSection } from './sections/AudienceSection'
import { OutcomesSection } from './sections/OutcomesSection'
import { LearningSection } from './sections/LearningSection'
import { CurriculumSection } from './sections/CurriculumSection'
import { RequirementsSection } from './sections/RequirementsSection'
import { DeliverablesSection } from './sections/DeliverablesSection'
import { InstructorsSection } from './sections/InstructorsSection'
import { PricingSection } from './sections/PricingSection'
import { FAQSection } from './sections/FAQSection'
import { TeamCTASection } from './sections/CTASection'
import { WhatsAppButton } from './components/ui/WhatsAppButton'

function App() {
  return (
    <div className="min-h-screen bg-vibe-void text-vibe-ice">
      <main className="flex flex-col">
        <HeroSection />
        <AudienceSection />
        <OutcomesSection />
        <LearningSection />
        <CurriculumSection />
        <RequirementsSection />
        <DeliverablesSection />
        <InstructorsSection />
        <PricingSection />
        <FAQSection />
        <TeamCTASection />
      </main>
      <Footer />
      <WhatsAppButton variant="floating" />
    </div>
  )
}

export default App
