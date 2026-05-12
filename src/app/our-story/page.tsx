import { Navbar } from '@/components/Navbar'
import { Ticker } from '@/components/Ticker'
import { Footer } from '@/components/Footer'
import { Disclaimer } from '@/components/Disclaimer'
import { RevealObserver } from '@/components/RevealObserver'
import { SmoothScroll } from '@/components/SmoothScroll'
import { PageCurtain } from '@/components/PageCurtain'
import { OurStoryHero } from './sections/OurStoryHero'
import { Foundation } from './sections/Foundation'
import { Founder } from './sections/Founder'
import { FiveRoots } from './sections/FiveRoots'
import { StoryCTA } from './sections/StoryCTA'

export default function OurStoryPage() {
  return (
    <SmoothScroll>
      <PageCurtain />
      <RevealObserver />
      <Navbar />
      <main>
        <OurStoryHero />
        <Foundation />
        <Ticker />
        <Founder />
        <FiveRoots />
        <StoryCTA />
      </main>
      <Footer />
      <Disclaimer />
    </SmoothScroll>
  )
}
