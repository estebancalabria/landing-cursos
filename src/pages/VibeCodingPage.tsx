import { ArrowLeft } from 'lucide-react'
import { Footer } from '../components/layout/Footer'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { AudienceSection } from '../sections/AudienceSection'
import { CurriculumSection } from '../sections/CurriculumSection'
import { DeliverablesSection } from '../sections/DeliverablesSection'
import { FAQSection } from '../sections/FAQSection'
import { HeroSection } from '../sections/HeroSection'
import { InstructorsSection } from '../sections/InstructorsSection'
import { LearningSection } from '../sections/LearningSection'
import { OutcomesSection } from '../sections/OutcomesSection'
import { PricingSection } from '../sections/PricingSection'
import { RecommendationsSection } from '../sections/RecommendationsSection'
import { RequirementsSection } from '../sections/RequirementsSection'
import { TeamCTASection } from '../sections/CTASection'

export function VibeCodingPage() {
  return (
    <div className="min-h-screen bg-vibe-void text-vibe-ice">
      <header className="border-b border-vibe-ice/10 bg-vibe-night/95">
        <div className="mx-auto max-w-7xl px-6 py-3 sm:px-12 lg:px-16">
          <a
            href="/"
            aria-label="Volver al inicio de las capacitaciones"
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-vibe-ice/80 transition hover:text-vibe-ice focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-cobalt"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Volver a capacitaciones
          </a>
        </div>
      </header>
      <main className="flex flex-col">
        <HeroSection />
        <AudienceSection />
        <OutcomesSection />
        <LearningSection />
        <CurriculumSection />
        <RequirementsSection />
        <DeliverablesSection />
        <InstructorsSection />
        <RecommendationsSection />
        <PricingSection />
        <FAQSection />
        <TeamCTASection />
      </main>
      <Footer />
      <WhatsAppButton variant="floating" />
    </div>
  )
}
