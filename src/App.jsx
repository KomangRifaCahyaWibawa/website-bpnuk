import { useState } from 'react'
import BackToTop from './components/BackToTop'
import Footer from './components/Footer'
import IntroLoader, { shouldShowIntro } from './components/IntroLoader'
import Navbar from './components/Navbar'
import QuoteInterlude from './components/QuoteInterlude'
import About from './sections/About'
import Committee from './sections/Committee'
import CommunityPathways from './sections/CommunityPathways'
import Contact from './sections/Contact'
import Hero from './sections/Hero'
import History from './sections/History'
import VisionMission from './sections/VisionMission'

export default function App() {
  const [introComplete, setIntroComplete] = useState(() => !shouldShowIntro())

  return (
    <div id="top">
      <IntroLoader onComplete={() => setIntroComplete(true)} />

      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main" tabIndex={-1} className="focus-visible:outline-none">
        <Hero introComplete={introComplete} />
        <About />
        <History />
        <VisionMission />
        <Committee />
        <QuoteInterlude />
        <CommunityPathways />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
