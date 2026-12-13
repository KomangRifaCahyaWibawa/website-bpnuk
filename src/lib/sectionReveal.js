const SECTION_BY_HASH = {
  about: 'about',
  history: 'history',
  vision: 'vision',
  committee: 'committee',
  festival: 'community',
  tickets: 'community',
  programme: 'community',
  'get-involved': 'community',
  'join-form': 'community',
  contact: 'contact',
}

const SECTION_ORDER = [
  'about',
  'history',
  'vision',
  'committee',
  'quote',
  'community',
  'contact',
]

// Every section is mounted shortly after first paint, even while it is still
// outside the viewport. This keeps the page complete for readers who jump
// around, for print/full-page capture, and for browsers where the viewport
// observer is late — without putting any of that work on the critical path.
const PROGRESSIVE_ORDER = [...SECTION_ORDER, 'footer']

function normalizedId(hash) {
  return String(hash ?? '').replace(/^#/, '')
}

export function isSectionForHash(hash, sectionName) {
  return SECTION_BY_HASH[normalizedId(hash)] === sectionName
}

function dispatchReveal(sectionName) {
  window.dispatchEvent(
    new CustomEvent('rantau:reveal-section', { detail: sectionName }),
  )
}

/**
 * Mount every section during idle time, one per callback, starting after the
 * intro/first paint. The page therefore never stays as an empty dark shell,
 * but the work never competes with the initial render.
 */
export function scheduleProgressiveMounts({ startDelay = 300 } = {}) {
  if (typeof window === 'undefined') return () => {}

  let cancelled = false
  const queue = [...PROGRESSIVE_ORDER]

  const schedule = window.requestIdleCallback
    ? (callback) => window.requestIdleCallback(callback, { timeout: 900 })
    : (callback) =>
        window.setTimeout(
          () => callback({ didTimeout: true, timeRemaining: () => 0 }),
          320,
        )

  const step = () => {
    if (cancelled) return

    const next = queue.shift()
    if (!next) return

    dispatchReveal(next)
    if (queue.length) schedule(step)
  }

  const timer = window.setTimeout(() => schedule(step), startDelay)

  return () => {
    cancelled = true
    window.clearTimeout(timer)
  }
}

/**
 * Ask a deferred section to mount now (for anchor navigation), even if it is
 * still far outside the viewport.
 */
export function revealSection(hash) {
  if (typeof window === 'undefined') return
  const sectionName = SECTION_BY_HASH[normalizedId(hash)]
  if (!sectionName) return
  dispatchReveal(sectionName)
}

/**
 * Mount the target and every section above it. Without this, a later section
 * could be measured while shorter placeholders above it are still waiting to
 * be replaced by their real content.
 */
function revealSectionsThrough(hash) {
  const sectionName = SECTION_BY_HASH[normalizedId(hash)]
  if (!sectionName) return

  const end = SECTION_ORDER.indexOf(sectionName)
  if (end < 0) return

  for (let index = 0; index <= end; index += 1) {
    dispatchReveal(SECTION_ORDER[index])
  }
}

function placeholdersAbove(node) {
  const targetTop = node.getBoundingClientRect().top + window.scrollY

  return [...document.querySelectorAll('[data-deferred-placeholder]')].some(
    (placeholder) => {
      const top = placeholder.getBoundingClientRect().top + window.scrollY
      return top < targetTop - 1
    },
  )
}

/**
 * Resolve once the real section exists and every placeholder above it has been
 * replaced, so the measured scroll position will not shift afterwards.
 */
export function waitForAnchor(hash, callback, { timeout = 6000, interval = 80 } = {}) {
  if (typeof window === 'undefined') return

  revealSectionsThrough(hash)

  let attempts = 0
  const maxAttempts = Math.ceil(timeout / interval)

  const check = () => {
    const node = document.querySelector(hash)
    const pending = !node || node.hasAttribute('data-deferred-placeholder')
    const settling = !pending && placeholdersAbove(node)

    if (!pending && !settling) {
      callback(node)
      return
    }

    attempts += 1
    if (attempts >= maxAttempts) {
      callback(node ?? null)
      return
    }

    window.setTimeout(check, interval)
  }

  check()
}
