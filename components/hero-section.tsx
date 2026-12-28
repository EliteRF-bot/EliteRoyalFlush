import Image from 'next/image'
import { Star } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="top" className="relative isolate flex min-h-screen items-center overflow-hidden bg-black">
      <Image
        src="/images/2-stall-trailer-intro.jpg"
        alt="An Elite Royal Flush black luxury restroom trailer at an evening event"
        width={1440}
        height={1800}
        priority
        sizes="100vw"
        className="absolute left-1/2 top-0 h-auto max-w-none -translate-x-1/2 brightness-110"
        style={{ width: 'max(100%, 150vh)' }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-black/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            <Star className="size-3.5 fill-gold" aria-hidden="true" />
            Premium Event Sanitation
          </span>

          <h1 className="mt-6 font-serif text-4xl leading-[1.05] text-balance text-white drop-shadow sm:text-6xl">
            Luxury Restrooms. Wherever You Celebrate.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 drop-shadow sm:text-xl">
            Elite Royal Flush delivers climate-controlled luxury restroom
            trailers with running water, elegant interiors, and white-glove
            service across Southern California.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#book"
              className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-7 text-base font-semibold text-black shadow-lg transition-colors hover:bg-gold/90"
            >
              Book Your Date
            </a>
            <a
              href="#trailers"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 bg-black/40 px-7 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              View Trailers
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/25 pt-6 text-white">
            <div>
              <dt className="sr-only">Events served</dt>
              <dd className="font-serif text-2xl text-gold sm:text-3xl">500+</dd>
              <dd className="mt-1 text-xs uppercase tracking-wide text-white/70">
                Events Served
              </dd>
            </div>
            <div>
              <dt className="sr-only">Average rating</dt>
              <dd className="font-serif text-2xl text-gold sm:text-3xl">5.0</dd>
              <dd className="mt-1 text-xs uppercase tracking-wide text-white/70">
                Average Rating
              </dd>
            </div>
            <div>
              <dt className="sr-only">Response time</dt>
              <dd className="font-serif text-2xl text-gold sm:text-3xl">24hr</dd>
              <dd className="mt-1 text-xs uppercase tracking-wide text-white/70">
                Response Time
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
