import { useEffect, useRef, useState } from 'react'
import Button from './Button'
import { festival } from '../data/festival'

const CALENDAR_FILE = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Rantau UK//Festival Rantau 2027//EN',
  'CALSCALE:GREGORIAN',
  'BEGIN:VEVENT',
  'UID:festival-rantau-2027@rantau-uk.example',
  'DTSTAMP:20260101T000000Z',
  'DTSTART:20270612T100000Z',
  'DTEND:20270613T200000Z',
  'SUMMARY:Festival Rantau 2027',
  'LOCATION:Riverside Fields\\, London',
  'DESCRIPTION:A taste of all 13 states\\, in one London field. Fictional event created for WEB 26.',
  'END:VEVENT',
  'END:VCALENDAR',
].join('\r\n')

export default function FestivalActions() {
  const [feedback, setFeedback] = useState('')
  const timerRef = useRef(null)

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    },
    [],
  )

  const announce = (message) => {
    setFeedback(message)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setFeedback(''), 4000)
  }

  const addToCalendar = () => {
    const blob = new Blob([CALENDAR_FILE], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'festival-rantau-2027.ics'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    announce('Calendar file downloaded.')
  }

  const shareFestival = async () => {
    const url = window.location.href.split('#')[0]
    const shareData = {
      title: festival.name,
      text: `${festival.name} — ${festival.tagline}`,
      url,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        return
      }
      await navigator.clipboard.writeText(url)
      announce('Link copied to your clipboard.')
    } catch (error) {
      if (error?.name === 'AbortError') return
      announce('Sharing is not available in this browser.')
    }
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        <Button
          variant="outlineLight"
          icon="calendar"
          onClick={addToCalendar}
          className="min-h-10 px-3 text-[0.78rem]"
        >
          Add to calendar
        </Button>
        <Button
          variant="outlineLight"
          icon="share"
          onClick={shareFestival}
          className="min-h-10 px-3 text-[0.78rem]"
        >
          Share
        </Button>
      </div>
      <p className="mt-2 min-h-5 text-[0.75rem] leading-relaxed text-paper/70" aria-live="polite">
        {feedback}
      </p>
    </div>
  )
}
