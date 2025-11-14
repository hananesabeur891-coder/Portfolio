import { AnimatedNav } from '@/components/animated-nav'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { TimelineSection } from '@/components/timeline-section'
import { FeaturedProjects } from '@/components/featured-projects'
import { SkillsSection } from '@/components/skills-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <AnimatedNav />
      <HeroSection />
      <AboutSection />
      <TimelineSection />
      <FeaturedProjects />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
