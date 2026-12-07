import BackToTop from './components/BackToTop'
import Footer from './components/Footer'
import IntroLoader from './components/IntroLoader'
import Navbar from './components/Navbar'
import About from './sections/About'
import Committee from './sections/Committee'
import CommunityPathways from './sections/CommunityPathways'
import Contact from './sections/Contact'
import Hero from './sections/Hero'
import History from './sections/History'
import VisionMission from './sections/VisionMission'

export default function App() {
  return (
    <div id="top">
      <IntroLoader />

      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main" tabIndex={-1} className="focus-visible:outline-none">
        <Hero />
        <About />
        <History />
        <VisionMission />
        <Committee />
        <CommunityPathways />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
