import { useEffect } from 'react'
import { GEMINI_SALES_NAME } from '../assets/data/courses'
import { HomeFooter } from '../components/layout/HomeFooter'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { salesWhatsAppMessages } from '../assets/data/geminiSalesCourse'
import {
  GeminiSalesAudienceSection,
  GeminiSalesMethodSection,
  GeminiSalesOutcomesSection,
  GeminiSalesTakeawaysSection,
} from '../sections/GeminiSalesOverviewSections'
import {
  GeminiSalesEnrollmentSection,
  GeminiSalesFAQSection,
  GeminiSalesTeamSection,
} from '../sections/GeminiSalesEnrollmentSections'
import { GeminiSalesCurriculumSection } from '../sections/GeminiSalesCurriculumSection'
import {
  GeminiSalesInstructorSection,
  GeminiSalesPracticalInfoSection,
  GeminiSalesResultsSection,
} from '../sections/GeminiSalesInstructorSections'
import { GeminiSalesHeader, GeminiSalesHeroSection } from '../sections/GeminiSalesHeroSection'

export function GeminiSalesPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = `${GEMINI_SALES_NAME} · Esteban Calabria`

    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <div className="min-h-screen bg-vibe-void text-vibe-ice">
      <GeminiSalesHeader />
      <main>
        <GeminiSalesHeroSection />
        <GeminiSalesAudienceSection />
        <GeminiSalesOutcomesSection />
        <GeminiSalesMethodSection />
        <GeminiSalesCurriculumSection />
        <GeminiSalesTakeawaysSection />
        <GeminiSalesInstructorSection />
        <GeminiSalesResultsSection />
        <GeminiSalesPracticalInfoSection />
        <GeminiSalesEnrollmentSection />
        <GeminiSalesFAQSection />
        <GeminiSalesTeamSection />
      </main>
      <HomeFooter />
      <WhatsAppButton variant="floating" message={salesWhatsAppMessages.consultation} />
    </div>
  )
}
