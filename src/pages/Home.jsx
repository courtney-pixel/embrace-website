import Hero from '../components/Hero'
import ComingSoon from '../components/ComingSoon'
import LatestEpisode from '../components/LatestEpisode'
import VisionSection from '../components/VisionSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <ComingSoon />
      <LatestEpisode />
      <VisionSection />
      <Footer />
    </main>
  )
}
