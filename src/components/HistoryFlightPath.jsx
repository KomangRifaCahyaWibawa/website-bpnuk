import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import AirplaneIcon from './art/AirplaneIcon'

const DESKTOP_QUERY = '(min-width: 1024px)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)
const round = (value) => Math.round(value * 100) / 100

function offsetWithin(element, ancestor) {
  let x = 0
  let y = 0
  let node = element

  while (node && node !== ancestor) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent
  }

  return {
    x,
    y,
    width: element.offsetWidth,
    height: element.offsetHeight,
  }
}

function buildFlightPath(points) {
  if (points.length < 2) return ''

  const padded = [points[0], ...points, points[points.length - 1]]
  let path = `M${round(points[0].x)} ${round(points[0].y)}`

  for (let index = 0; index < points.length - 1; index += 1) {
    const previous = padded[index]
    const start = padded[index + 1]
    const end = padded[index + 2]
    const next = padded[index + 3]

    const controlOneX = start.x + (end.x - previous.x) / 6
    const controlOneY = start.y + (end.y - previous.y) / 6
    const controlTwoX = end.x - (next.x - start.x) / 6
    const controlTwoY = end.y - (next.y - start.y) / 6

    path += ` C${round(controlOneX)} ${round(controlOneY)} ${round(controlTwoX)} ${round(
      controlTwoY,
    )} ${round(end.x)} ${round(end.y)}`
  }

  return path
}

export default function HistoryFlightPath({ sectionRef, anchorRefs }) {
  const rawId = useId()
  const maskId = `history-flight-mask-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  const pathRef = useRef(null)
  const maskPathRef = useRef(null)
  const planeRef = useRef(null)
  const geometryRef = useRef({ totalLength: 0 })
  const progressRef = useRef(0)

  const [geometry, setGeometry] = useState(null)
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(REDUCED_QUERY).matches,
  )

  useEffect(() => {
    const query = window.matchMedia(REDUCED_QUERY)
    const handleChange = () => setReduceMotion(query.matches)

    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  const placePlane = useCallback((length) => {
    const current = geometryRef.current
    const path = pathRef.current
    const plane = planeRef.current

    if (!path || !plane || !current.totalLength) return

    const position = path.getPointAtLength(length)
    const before = path.getPointAtLength(Math.max(0, length - 1))
    const after = path.getPointAtLength(Math.min(current.totalLength, length + 1))
    const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI

    plane.style.transform = `translate3d(${round(position.x)}px, ${round(position.y)}px, 0) rotate(${round(angle)}deg)`
  }, [])

  const paintProgress = useCallback(
    (progress) => {
      const current = geometryRef.current
      const mask = maskPathRef.current
      if (!mask || !current.totalLength) return

      const length = clamp(progress, 0, 1) * current.totalLength
      mask.setAttribute('stroke-dasharray', `${length} ${current.totalLength + 1}`)
      placePlane(length)
    },
    [placePlane],
  )

  useEffect(() => {
    if (reduceMotion) return undefined

    let frame = 0

    const update = () => {
      frame = 0
      const current = geometryRef.current
      if (!current.totalLength || !current.points?.length) return

      const viewportTop = window.scrollY
      const viewportBottom = viewportTop + window.innerHeight
      const sectionTop = current.sectionDocumentTop
      const sectionBottom = sectionTop + current.sectionHeight
      if (sectionBottom < viewportTop - 200 || sectionTop > viewportBottom + 200) return

      const start = sectionTop + current.points[0].y
      const end = sectionTop + current.points[current.points.length - 1].y
      const focalPoint = viewportTop + window.innerHeight * 0.55
      const progress = clamp((focalPoint - start) / Math.max(1, end - start), 0, 1)

      progressRef.current = progress
      paintProgress(progress)
    }

    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate, { passive: true })
    requestUpdate()

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [geometry, paintProgress, reduceMotion])

  useLayoutEffect(() => {
    if (!geometry) return

    const path = pathRef.current
    const mask = maskPathRef.current
    if (!path || !mask) return

    const totalLength = path.getTotalLength()
    if (!totalLength) return

    geometryRef.current = { ...geometry, totalLength }

    if (reduceMotion) {
      // Show the complete route, with the aircraft parked at Chapter 01.
      mask.setAttribute('stroke-dasharray', `${totalLength} ${totalLength}`)
      placePlane(Math.min(1, totalLength))
      return
    }

    paintProgress(progressRef.current)
  }, [geometry, placePlane, paintProgress, reduceMotion])

  useEffect(() => {
    const section = sectionRef.current
    const anchors = anchorRefs.current?.filter(Boolean) ?? []
    if (!section || anchors.length < 2) return undefined

    let frame = 0
    let cancelled = false

    const measure = () => {
      const width = section.offsetWidth
      const height = section.offsetHeight
      if (!width || !height) return

      const sectionDocumentTop = section.getBoundingClientRect().top + window.scrollY
      const isDesktop = window.matchMedia(DESKTOP_QUERY).matches

      const points = anchors.map((anchor, index) => {
        const box = offsetWithin(anchor, section)
        const isLeft = box.x + box.width / 2 < width / 2

        let x
        if (isDesktop) {
          x = isLeft ? box.x + box.width + 24 : box.x - 24
        } else {
          // Follow the mobile timeline gutter, away from the paragraph copy.
          x = box.x - (18 + (index % 2) * 8)
        }

        return {
          x: clamp(x, 12, width - 12),
          y: box.y + box.height / 2,
        }
      })

      setGeometry({
        width,
        height,
        sectionDocumentTop,
        sectionHeight: height,
        points,
        path: buildFlightPath(points),
      })
    }

    const scheduleMeasure = () => {
      if (cancelled) return
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(measure)
    }

    const observer = new ResizeObserver(scheduleMeasure)
    observer.observe(section)
    anchors.forEach((anchor) => observer.observe(anchor))

    window.addEventListener('resize', scheduleMeasure, { passive: true })
    window.addEventListener('load', scheduleMeasure)
    scheduleMeasure()

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) scheduleMeasure()
      })
    }

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', scheduleMeasure)
      window.removeEventListener('load', scheduleMeasure)
    }
  }, [anchorRefs, sectionRef])

  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      <svg className="h-full w-full" fill="none" focusable="false">
        {geometry ? (
          <>
            <path
              ref={pathRef}
              d={geometry.path}
              stroke="rgba(234, 179, 8, 0.18)"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />

            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={geometry.width}
              height={geometry.height}
            >
              <path
                ref={maskPathRef}
                d={geometry.path}
                stroke="#ffffff"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="0 1"
              />
            </mask>

            <path
              d={geometry.path}
              stroke="#EAB308"
              strokeWidth="2.5"
              strokeDasharray="6 8"
              strokeLinecap="round"
              mask={`url(#${maskId})`}
            />
          </>
        ) : null}
      </svg>

      {geometry ? (
        <div
          ref={planeRef}
          className="absolute left-0 top-0 z-20 h-0 w-0 will-change-transform"
          style={{ transform: 'translate3d(-999px, -999px, 0)' }}
        >
          <div className="absolute -left-3.5 -top-3.5 h-7 w-7 lg:-left-[1.125rem] lg:-top-[1.125rem] lg:h-9 lg:w-9">
            <AirplaneIcon className="h-full w-full" />
          </div>
        </div>
      ) : null}
    </div>
  )
}
