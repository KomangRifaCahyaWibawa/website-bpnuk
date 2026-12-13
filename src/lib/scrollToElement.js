const DEFAULT_OFFSET = 92 // 4.25rem navbar + 1.5rem breathing room
const MAX_DURATION = 1000
const MIN_DURATION = 360

let activeScrolls = 0
let previousScrollBehavior = ''

function clampScroll(value) {
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  return Math.min(Math.max(value, 0), max)
}

function desiredTop(target, offset) {
  return target.getBoundingClientRect().top + window.scrollY - offset
}

function beginManualScroll() {
  if (activeScrolls === 0) {
    previousScrollBehavior = document.documentElement.style.scrollBehavior
    // CSS scroll-behavior:smooth would turn every rAF correction into a new
    // competing animation. Drive this one manually instead.
    document.documentElement.style.scrollBehavior = 'auto'
  }
  activeScrolls += 1
}

function endManualScroll() {
  activeScrolls = Math.max(0, activeScrolls - 1)
  if (activeScrolls === 0) {
    document.documentElement.style.scrollBehavior = previousScrollBehavior
  }
}

/**
 * Smooth anchor scrolling that keeps re-measuring the destination. Lazy
 * sections above the target can grow while the page is moving; a native hash
 * jump would keep the old coordinate and stop short.
 */
export function scrollToElement(
  target,
  { hash, updateHash = false, offset = DEFAULT_OFFSET, instant = false, onDone } = {},
) {
  if (!target) return

  if (updateHash && hash) window.history.pushState(null, '', hash)

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const shouldAnimate = !instant && !reduce
  const startY = window.scrollY
  const startTarget = desiredTop(target, offset)
  const distance = startTarget - startY
  const duration = Math.min(
    MAX_DURATION,
    Math.max(MIN_DURATION, Math.abs(distance) * 0.38),
  )
  const startTime = performance.now()
  let finishTime = 0
  let finished = false

  beginManualScroll()

  const finish = () => {
    if (finished) return
    finished = true
    endManualScroll()
    if (onDone) onDone()
  }

  if (!shouldAnimate) {
    window.scrollTo(0, clampScroll(startTarget))
    finishTime = performance.now()
  }

  const tick = (now) => {
    if (!finishTime) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const currentTarget = desiredTop(target, offset)
      window.scrollTo(0, clampScroll(startY + (currentTarget - startY) * eased))

      if (progress < 1) {
        window.requestAnimationFrame(tick)
        return
      }

      finishTime = now
    }

    // Content above may still settle for a moment after the animation ends.
    // Keep the destination pinned instead of finishing a few hundred pixels off.
    if (now - finishTime < 1200) {
      const delta = desiredTop(target, offset) - window.scrollY
      if (Math.abs(delta) > 2) {
        window.scrollTo(0, clampScroll(desiredTop(target, offset)))
        window.requestAnimationFrame(tick)
        return
      }
    }

    finish()
  }

  window.requestAnimationFrame(tick)
}
