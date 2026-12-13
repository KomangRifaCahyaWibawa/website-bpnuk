import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'
import Button from './Button'
import Icon from './Icon'
import { revealSection, waitForAnchor } from '../lib/sectionReveal'
import { lockScroll, unlockScroll } from '../lib/scrollLock'
import { scrollToElement } from '../lib/scrollToElement'
import { navLinks, site } from '../data/site'

function focusSectionHeading(target) {
  const heading = target.querySelector('h1, h2, h3')
  if (!heading) return
  if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
  heading.focus({ preventScroll: true })
}

function scrollToSection(target, hash, updateHash) {
  scrollToElement(target, {
    hash,
    updateHash,
    onDone: () => focusSectionHeading(target),
  })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const lastY = useRef(0)
  const menuOpenRef = useRef(false)
  const menuRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    menuOpenRef.current = menuOpen
    if (menuOpen) setHidden(false)
  }, [menuOpen])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY.current
      setScrolled(y > 28)

      if (!menuOpenRef.current && y > 300 && Math.abs(delta) > 6) {
        setHidden(delta > 0)
      } else if (y <= 300) {
        setHidden(false)
      }

      lastY.current = y

      // Lightweight scrollspy: the last nav section whose top has passed the header wins.
      let current = ''
      for (const link of navLinks) {
        const section = document.getElementById(link.href.slice(1))
        if (!section) continue
        if (section.getBoundingClientRect().top <= 140) current = link.href.slice(1)
      }
      setActiveSection((previous) => (previous === current ? previous : current))
    }

    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    requestUpdate()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const dialog = menuRef.current
    if (!dialog) return

    if (menuOpen && !dialog.open) {
      dialog.showModal()
      closeButtonRef.current?.focus()
    }
    if (!menuOpen && dialog.open) dialog.close()
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    lockScroll()
    return () => unlockScroll()
  }, [menuOpen])

  // A menu opened on a phone should never survive a resize into the desktop
  // navigation, where its close button is no longer part of the layout.
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const handleChange = (event) => {
      if (event.matches) setMenuOpen(false)
    }

    if (media.addEventListener) media.addEventListener('change', handleChange)
    else media.addListener(handleChange)

    return () => {
      if (media.removeEventListener) media.removeEventListener('change', handleChange)
      else media.removeListener(handleChange)
    }
  }, [])

  useEffect(() => {
    const handleHistoryNavigation = () => {
      const hash = window.location.hash
      if (!hash) return

      revealSection(hash)
      waitForAnchor(hash, (target) => {
        if (!target) return
        scrollToSection(target, hash, false)
      })
    }

    window.addEventListener('popstate', handleHistoryNavigation)
    return () => window.removeEventListener('popstate', handleHistoryNavigation)
  }, [])

  const handleDialogClose = () => setMenuOpen(false)

  const handleDialogClick = (event) => {
    if (event.target === event.currentTarget) setMenuOpen(false)
  }

  const handleAnchorNavigation = (event, href) => {
    event.preventDefault()
    setMenuOpen(false)

    const dialog = menuRef.current
    if (dialog?.open) dialog.close()

    revealSection(href)
    waitForAnchor(href, (target) => {
      if (target) scrollToSection(target, href, true)
    })
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[transform,background-color,border-color,color] duration-300 ease-out ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'border-b border-ink/10 bg-paper/95 text-ink backdrop-blur-md supports-[backdrop-filter]:bg-paper/85'
            : 'border-b border-paper/10 bg-navy text-paper'
        }`}
      >
        <div className="container-editorial flex h-[4.25rem] items-center justify-between gap-6">
          <Logo tone={scrolled ? 'dark' : 'light'} compact />

          <div className="ml-auto hidden items-center gap-4 lg:flex xl:gap-6">
            <nav aria-label="Primary" className="flex items-center gap-4 xl:gap-6">
              {navLinks.map((link) => {
                const active = activeSection === link.href.slice(1)
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'location' : undefined}
                    onClick={(event) => handleAnchorNavigation(event, link.href)}
                    className={`relative py-2 text-[0.8rem] font-semibold tracking-[-0.01em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:transition-transform after:duration-300 ${
                      active
                        ? scrolled
                          ? 'text-crimson after:scale-x-100 after:bg-crimson'
                          : 'text-marigold after:scale-x-100 after:bg-marigold'
                        : scrolled
                          ? 'text-ink/70 after:scale-x-0 after:bg-crimson hover:text-crimson'
                          : 'text-paper/75 after:scale-x-0 after:bg-marigold hover:text-marigold'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>
            <Button
              href="#get-involved"
              icon="arrowRight"
              onClick={(event) => handleAnchorNavigation(event, '#get-involved')}
              className="min-h-10 px-4 text-[0.78rem]"
            >
              Join us
            </Button>
          </div>

          <div className="flex items-center lg:hidden">
            <button
              type="button"
              className={`icon-button border ${
                scrolled
                  ? 'border-ink/15 text-ink hover:bg-ink/5'
                  : 'border-paper/20 text-paper hover:bg-paper/10'
              }`}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-haspopup="dialog"
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" size={21} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="mobile-menu"
        ref={menuRef}
        className="mobile-dialog"
        aria-labelledby="mobile-menu-title"
        onClick={handleDialogClick}
        onClose={handleDialogClose}
        onCancel={handleDialogClose}
      >
        <div className="flex min-h-dvh flex-col bg-navy text-paper">
          <div className="flex items-center justify-between border-b border-paper/10 px-5 py-4">
            <Logo tone="light" compact onClick={() => setMenuOpen(false)} />
            <button
              ref={closeButtonRef}
              type="button"
              className="icon-button border border-paper/20 text-paper hover:bg-paper/10"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="close" size={21} strokeWidth={1.8} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-10 pt-7">
            <h2 id="mobile-menu-title" className="sr-only">
              Navigation
            </h2>
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={
                        activeSection === link.href.slice(1) ? 'location' : undefined
                      }
                      onClick={(event) => handleAnchorNavigation(event, link.href)}
                      className="group flex items-center justify-between border-b border-paper/10 py-3"
                    >
                      <span className="font-display text-[2rem] leading-tight tracking-[-0.03em] text-paper transition-colors group-hover:text-marigold">
                        {link.label}
                      </span>
                      <Icon
                        name="arrowUpRight"
                        size={15}
                        strokeWidth={2}
                        className="text-paper/55 transition-colors group-hover:text-marigold"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-7">
              <Button
                href="#get-involved"
                icon="arrowRight"
                onClick={(event) => handleAnchorNavigation(event, '#get-involved')}
                className="w-full"
              >
                Join Rantau UK — it&apos;s free
              </Button>
            </div>

            <p className="mt-8 max-w-xs text-[0.8rem] leading-relaxed text-paper/70">
              Rantau UK is a fictional organisation created for the {site.hackathon} hackathon.
            </p>
          </div>
        </div>
      </dialog>
    </>
  )
}
