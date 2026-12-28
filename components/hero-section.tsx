import Image from 'next/image'
import { Star } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-foreground">
      <Image
        src="/images/2-stall-trailer-intro.jpg"
        alt="Elite Royal Flush black luxury restroom trailer at an evening event"
        width={1440}
        height={1800}
        priority
        sizes="100vw"
        className="absolute left-1/2 top-0 h-auto max-w-none -translate-x-1/2 brightness-110"
        style={{ width: 'max(100%, 150svh)' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/35 to-foreground/15"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-28 pb-20 sm:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background/5 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-gold uppercase backdrop-blur-sm">
            <Star className="size-3.5 fill-gold" aria-hidden="true" />
            Premium Event Sanitation
          </span>
          <h1 className="mt-6 font-serif text-4xl leading-[1.05] font-medium text-balance text-background sm:text-6xl">
            Luxury Restrooms. Wherever You Celebrate.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-background/80">
            Premium portable restroom solutions for weddings, private events,
            and construction sites — clean, reliable, and elegant.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#deposit"
              className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-gold-foreground shadow-lg shadow-black/25 transition-colors hover:bg-gold/90"
            >
              Make a Deposit
            </a>
            <a
              href="#availability"
              className="inline-flex items-center justify-center rounded-full border border-background/40 bg-background/5 px-7 py-3.5 text-base font-semibold text-background backdrop-blur-sm transition-colors hover:bg-background/15"
            >
              Check Availability
            </a>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-background">
            <div>
              <dt className="sr-only">Cleanliness</dt>
              <dd className="font-serif text-2xl text-gold">Spotless</dd>
              <dd className="text-sm text-background/70">
                Sanitized before every event
              </dd>
            </div>
            <div>
              <dt className="sr-only">Reliability</dt>
              <dd className="font-serif text-2xl text-gold">On Time</dd>
              <dd className="text-sm text-background/70">
                Delivery &amp; pickup handled
              </dd>
            </div>
            <div>
              <dt className="sr-only">Experience</dt>
              <dd className="font-serif text-2xl text-gold">Upscale</dd>
              <dd className="text-sm text-background/70">
                A finish your guests notice
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
