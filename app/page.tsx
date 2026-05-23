import Navbar from '@/components/navbar/Navbar'
import HeroSection from '@/components/hero/HeroSection'
import AboutSection from '@/components/about/AboutSection'
import ServicesSection from '@/components/services/ServicesSection'
import CaseStudiesSection from '@/components/case-studies/CaseStudiesSection'
import ExperienceSection from '@/components/experience/ExperienceSection'
import ContactSection from '@/components/contact/ContactSection'
import SmoothScroll from '@/components/smooth-scroll/SmoothScroll'
import CustomCursor from '@/components/custom-cursor/CustomCursor'

export default function HomePage() {
  return (
    <SmoothScroll>

      {/* CUSTOM CURSOR */}
      <CustomCursor />

      <main className='relative bg-[#070707] text-white overflow-hidden'>

        {/* GLOBAL GLOW */}
        <div className='fixed inset-0 -z-10 overflow-hidden'>

          <div className='absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[140px]' />

          <div className='absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[140px]' />

        </div>

        {/* SECTIONS */}
        <Navbar />

        <HeroSection />

        <AboutSection />

        <ServicesSection />

        <CaseStudiesSection />

        <ExperienceSection />

        <ContactSection />

      </main>

    </SmoothScroll>
  )
}