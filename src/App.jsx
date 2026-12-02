import { useState } from 'react'
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import DemoBar from './components/DemoBar'
import Icon from './components/Icon'
import Navbar from './components/Navbar'
import About from './sections/About'
import Committee from './sections/Committee'
import Contact from './sections/Contact'
import Festival from './sections/Festival'
import Footer from './sections/Footer'
import GetInvolved from './sections/GetInvolved'
import Hero from './sections/Hero'
import History from './sections/History'
import VisionMission from './sections/VisionMission'

export default function App() {
  const [joinIntent, setJoinIntent] = useState('join')
  const [showTop, setShowTop] = useState(false)
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()

  useMotionValueEvent(scrollY, 'change', (value) => {
    setShowTop(value > 1100)
  })

  const scrollToTop = (event) => {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div id="top">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <DemoBar />
      <Navbar />

      <main id="main" tabIndex={-1} className="focus-visible:outline-none">
        <Hero />
        <About />
        <History />
        <VisionMission />
        <Committee />
        <Festival onIntent={setJoinIntent} />
        <GetInvolved intent={joinIntent} onIntent={setJoinIntent} />
        <Contact />
      </main>

      <Footer />

      <a
        href="#top"
        onClick={scrollToTop}
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
        aria-label="Back to top"
        className={`fixed bottom-5 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 bg-navy text-paper shadow-[0_14px_30px_-12px_rgba(11,16,51,0.7)] transition-[opacity,transform,visibility] duration-300 hover:-translate-y-1 hover:bg-navy-soft sm:bottom-6 sm:right-6 ${
          showTop ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
        }`}
      >
        <Icon name="arrowUp" size={18} strokeWidth={2.1} />
      </a>
    </div>
  )
}
