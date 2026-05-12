import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { IsThisForYou } from '@/components/IsThisForYou'
import { Ticker } from '@/components/Ticker'
import { Consciousness } from '@/components/Consciousness'
import { Conditions } from '@/components/Conditions'
import { WomenImage } from '@/components/WomenImage'
import { HealTogether } from '@/components/HealTogether'
import { PullQuote } from '@/components/PullQuote'
import { CTASection } from '@/components/CTASection'
import { ContactForm } from '@/components/ContactForm'
import { Footer } from '@/components/Footer'
import { Disclaimer } from '@/components/Disclaimer'
import { RevealObserver } from '@/components/RevealObserver'
import { SmoothScroll } from '@/components/SmoothScroll'
import { PageCurtain } from '@/components/PageCurtain'

export default function Home() {
  return (
    <SmoothScroll>
      <PageCurtain />
      <RevealObserver />
      <Navbar />
      <main>
        <Hero />
        <IsThisForYou />
        <Consciousness />
        <Ticker />
        <Conditions />
        <WomenImage />
        <PullQuote>
          Most approaches manage your hormonal condition. We work with the body — physically and emotionally — healing the symptoms, the nervous system, and the deeper roots beneath them.
        </PullQuote>
        <HealTogether />
        <CTASection />
        <ContactForm />
      </main>
      <Footer />
      <Disclaimer />
    </SmoothScroll>
  )
}
