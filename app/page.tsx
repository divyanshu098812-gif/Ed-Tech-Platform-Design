import { BottomNav } from '@/components/bottom-nav'
import { FeaturedCourses } from '@/components/featured-courses'
import { FreeResources } from '@/components/free-resources'
import { HeroSection } from '@/components/hero-section'
import { InteractiveLab } from '@/components/interactive-lab'
import { LearningPaths } from '@/components/learning-paths'
import { PlacementStories } from '@/components/placement-stories'
import { ScrollProgress } from '@/components/scroll-progress'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { TrustIndicators } from '@/components/trust-indicators'
import { VideoTestimonials } from '@/components/video-testimonials'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function Page() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustIndicators />
        <FeaturedCourses />
        <LearningPaths />
        <InteractiveLab />
        <PlacementStories />
        <VideoTestimonials />
        <FreeResources />
        <SiteFooter />
      </main>
      <WhatsAppButton />
      <BottomNav />
    </div>
  )
}
