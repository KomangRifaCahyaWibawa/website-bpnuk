let locks = 0
let previousOverflow = ''

/**
 * Shared body-scroll lock for overlays. A simple counter avoids one overlay
 * restoring a stale overflow value while another one is still open — the
 * classic "page is stuck and cannot scroll" bug.
 */
export function lockScroll() {
  if (typeof document === 'undefined') return
  if (locks === 0) {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  locks += 1
}

export function unlockScroll() {
  if (typeof document === 'undefined') return
  locks = Math.max(0, locks - 1)
  if (locks === 0) {
    document.body.style.overflow = previousOverflow
  }
}
