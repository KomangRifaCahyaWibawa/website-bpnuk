import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import BackToTop from './components/BackToTop'
import IntroLoader from './components/IntroLoader'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import { isSectionForHash, revealSection, waitForAnchor } from './lib/sectionReveal'
import { scrollToElement } from './lib/scrollToElement'

// Everything below the hero is split out of the first-paint bundle.
const About = lazy(() => import('./sections/About'))
const History = lazy(() => import('./sections/History'))
const VisionMission = lazy(() => import('./sections/VisionMission'))
const Committee = lazy(() => import('./sections/Committee'))
const QuoteInterlude = lazy(() => import('./components/QuoteInterlude'))
const CommunityPathways = lazy(() => import('./sections/CommunityPathways'))
const Contact = lazy(() => import('./sections/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function SectionPlaceholders({ placeholders }) {
  return (
    <div aria-hidden="true">
      {placeholders.map((placeholder, index) => (
        <div
          key={placeholder.id ?? index}
          id={placeholder.id}
          data-deferred-placeholder=""
          style={placeholder.minHeight ? { minHeight: placeholder.minHeight } : undefined}
        />
      ))}
    </div>
  )
}

/**
 * Keeps lazy sections out of the DOM until the reader approaches them. The
 * placeholder also reserves the anchor id, so menu links and deep links keep
 * working while the chunk is still on its way.
 */
function DeferredSection({ name, placeholders, children }) {
  const hostRef = useRef(null)
  const [show, setShow] = useState(() =>
    isSectionForHash(typeof window === 'undefined' ? '' : window.location.hash, name),
  )

  useEffect(() => {
    const handleReveal = (event) => {
      if (event.detail === name) setShow(true)
    }

    window.addEventListener('rantau:reveal-section', handleReveal)
    return () => window.removeEventListener('rantau:reveal-section', handleReveal)
  }, [name])

  useEffect(() => {
    if (show) return undefined

    const node = hostRef.current
    if (!node) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setShow(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShow(true)
        observer.disconnect()
      },
      { rootMargin: '160px 0px', threshold: 0 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [show])

  const fallback = <SectionPlaceholders placeholders={placeholders} />

  return (
    <div ref={hostRef}>
      {show ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}
    </div>
  )
}

/**
 * Native anchors that point at a lazily loaded section can be clicked before
 * its chunk has committed. Reveal the right section and retry instead of
 * dropping the navigation.
 */
function useLazyAnchorFallback() {
  useEffect(() => {
    const handleClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = event.target.closest?.('a[href^="#"]')
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      revealSection(hash)

      const target = document.querySelector(hash)
      if (target && !target.hasAttribute('data-deferred-placeholder')) return

      event.preventDefault()
      window.history.pushState(null, '', hash)
      waitForAnchor(hash, (node) => {
        if (node) scrollToElement(node)
      })
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])
}

export default function App() {
  useLazyAnchorFallback()

  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    revealSection(hash)
    waitForAnchor(hash, (node) => {
      if (!node) return
      // Deep links should land immediately, not animate across the whole page.
      scrollToElement(node, { instant: true })
    })
  }, [])

  return (
    <div id="top">
      <IntroLoader />

      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main" tabIndex={-1} className="focus-visible:outline-none">
        <Hero />

        <DeferredSection
          name="about"
          placeholders={[{ id: 'about', minHeight: '90vh' }]}
        >
          <About />
        </DeferredSection>

        <DeferredSection
          name="history"
          placeholders={[{ id: 'history', minHeight: '160vh' }]}
        >
          <History />
        </DeferredSection>

        <DeferredSection
          name="vision"
          placeholders={[{ id: 'vision', minHeight: '110vh' }]}
        >
          <VisionMission />
        </DeferredSection>

        <DeferredSection
          name="committee"
          placeholders={[{ id: 'committee', minHeight: '100vh' }]}
        >
          <Committee />
        </DeferredSection>

        <DeferredSection name="quote" placeholders={[{ minHeight: '40vh' }]}>
          <QuoteInterlude />
        </DeferredSection>

        <DeferredSection
          name="community"
          placeholders={[
            { id: 'festival', minHeight: '140vh' },
            { id: 'get-involved', minHeight: '120vh' },
          ]}
        >
          <CommunityPathways />
        </DeferredSection>

        <DeferredSection
          name="contact"
          placeholders={[{ id: 'contact', minHeight: '100vh' }]}
        >
          <Contact />
        </DeferredSection>
      </main>

      <DeferredSection name="footer" placeholders={[{ minHeight: '45vh' }]}>
        <Footer />
      </DeferredSection>

      <BackToTop />
    </div>
  )
}
