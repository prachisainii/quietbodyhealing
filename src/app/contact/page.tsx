import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Disclaimer } from '@/components/Disclaimer'
import { ContactForm } from '@/components/ContactForm'
import { RevealObserver } from '@/components/RevealObserver'
import { SmoothScroll } from '@/components/SmoothScroll'
import { PageCurtain } from '@/components/PageCurtain'
import { ContactHero } from './sections/ContactHero'
import { FollowJourney } from './sections/FollowJourney'

export default function ContactPage() {
  return (
    <SmoothScroll>
      <PageCurtain />
      <RevealObserver />
      <Navbar />
      <main>
        <ContactHero />
        <FollowJourney />
        <ContactForm />
      </main>
      <Footer />
      <Disclaimer />
    </SmoothScroll>
  )
}
