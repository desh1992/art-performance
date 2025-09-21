import Navigation from '@/components/Navigation'
import AuroraHero from '@/components/AuroraHero'
import About from '@/components/About'
import Coaching from '@/components/Coaching'
import { Calendar } from '@/components/ui/calendar'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <AuroraHero />
      <About />
      <Coaching />
      <Calendar />
      <Contact />
      <Footer />
    </main>
  )
}
