import { WauMark } from './Logo'

export default function QuoteInterlude() {
  return (
    <section
      aria-labelledby="interlude-quote"
      className="grain relative overflow-hidden bg-marigold text-navy"
    >
      <WauMark
        decorative
        className="pointer-events-none absolute -bottom-16 -right-10 h-72 w-64 opacity-[0.12] sm:-right-4 sm:h-96 sm:w-80"
      />

      <div className="container-editorial relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-3">
            <p className="eyebrow border-t border-navy/25 pt-3">Why we do this</p>
            <p className="mt-4 max-w-[15rem] text-[0.9rem] leading-relaxed text-navy/70">
              Support is the quiet part of the network — the phone call, the lift from the
              airport, the spare room.
            </p>
          </div>

          <figure className="lg:col-span-9">
            <blockquote>
              <p
                id="interlude-quote"
                className="text-balance font-display text-[clamp(2rem,4.8vw,4.1rem)] italic leading-[1.02] tracking-[-0.045em]"
              >
                “Nobody should have to call home at 3am because they had no one here.”
              </p>
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-navy/25 pt-5">
              <span className="font-display text-lg leading-none">Daniel Wong Jun Hao</span>
              <span className="h-1 w-1 rounded-full bg-crimson" aria-hidden="true" />
              <span className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-navy/70">
                Welfare Director · Cardiff
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
