import { useEffect, useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'
import Logo from './Logo'
import Button from './Button'
import Icon from './Icon'
import { navLinks, site } from '../data/site'

export default function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)
  const menuRef = useRef(null)
  const closeButtonRef = useRef(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const delta = y - lastY.current
    setScrolled(y > 28)

    if (!menuOpen && y > 300 && Math.abs(delta) > 6) {
      setHidden(delta > 0)
    } else if (y <= 300) {
      setHidden(false)
    }

    lastY.current = y
  })

  useEffect(() => {
    if (menuOpen) setHidden(false)
  }, [menuOpen])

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
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  const handleDialogClose = () => setMenuOpen(false)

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
        <div className="container-editorial flex h-[4.25rem] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo tone={scrolled ? 'dark' : 'light'} compact />
            <span
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.58rem] font-extrabold uppercase tracking-[0.16em] sm:inline-flex ${
                scrolled
                  ? 'border-crimson/25 bg-crimson/5 text-crimson'
                  : 'border-marigold/35 bg-marigold/10 text-marigold'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
              Demo
            </span>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group relative text-[0.8rem] font-semibold transition-colors ${
                  scrolled ? 'text-ink/68 hover:text-ink' : 'text-paper/72 hover:text-paper'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100 ${
                    scrolled ? 'bg-crimson' : 'bg-marigold'
                  }`}
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              href="#festival"
              icon="ticket"
              className="hidden min-h-10 px-4 py-2 text-[0.72rem] sm:inline-flex"
            >
              Get tickets
            </Button>
            <button
              type="button"
              className={`icon-button border lg:hidden ${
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
            <p id="mobile-menu-title" className="eyebrow text-paper/60">
              Explore Rantau UK
            </p>
            <nav aria-label="Mobile" className="mt-4">
              <ul>
                {navLinks.map((link, index) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline justify-between border-b border-paper/10 py-2.5"
                    >
                      <span className="font-display text-[2.1rem] leading-tight tracking-[-0.03em] text-paper transition-colors group-hover:text-marigold">
                        {link.label}
                      </span>
                      <span className="eyebrow text-marigold/75">0{index + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-7 flex flex-col gap-3">
              <Button href="#festival" icon="ticket" onClick={() => setMenuOpen(false)}>
                Get Festival tickets
              </Button>
              <Button
                href="#join"
                variant="outlineLight"
                icon="arrowUpRight"
                onClick={() => setMenuOpen(false)}
              >
                Join the network — it&apos;s free
              </Button>
            </div>

            <p className="mt-8 flex items-center gap-2 text-[0.74rem] font-bold tracking-[0.01em] text-marigold">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
              {site.demoNotice}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-paper/60">
              A fictional organisation created for the {site.hackathon} hackathon. No real
              accounts, events or contact details.
            </p>
          </div>
        </div>
      </dialog>
    </>
  )
}
