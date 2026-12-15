import { HomeFooter } from '../components/layout/HomeFooter'
import { HomeHeader } from '../components/layout/HomeHeader'
import { RecommendationsSection } from '../sections/RecommendationsSection'
import { AboutInstructorSection } from '../sections/AboutInstructorSection'
import { CorporateTrainingSection } from '../sections/CorporateTrainingSection'
import { CoursesSection } from '../sections/CoursesSection'
import { HomeCTASection } from '../sections/HomeCTASection'
import { HomeHeroSection } from '../sections/HomeHeroSection'
import { LearningPillarsSection } from '../sections/LearningPillarsSection'
import { UpcomingEventsSection } from '../sections/UpcomingEventsSection'

export function HomePage() {
  return (
    <div className="min-h-screen bg-vibe-void text-vibe-ice">
      <HomeHeader />
      <main>
        <HomeHeroSection />
        <UpcomingEventsSection />
        <CoursesSection />
        <LearningPillarsSection />
        <AboutInstructorSection />
        <RecommendationsSection variant="light" />
        <CorporateTrainingSection />
        <HomeCTASection />
      </main>
      <HomeFooter />
    </div>
  )
}
