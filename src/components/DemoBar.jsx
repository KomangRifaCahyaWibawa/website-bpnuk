import { site } from '../data/site'

export default function DemoBar() {
  return (
    <div className="relative z-[60] bg-marigold text-navy">
      <div className="container-editorial flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
        <p className="flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.01em]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
          <span>{site.demoNotice}</span>
        </p>
        <p className="hidden text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/80 sm:block">
          {site.hackathon} · Hackathon prototype
        </p>
      </div>
    </div>
  )
}
