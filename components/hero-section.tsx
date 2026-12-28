import { Star } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-black">
      <div
        role="img"
        aria-label="Elite Royal Flush black luxury restroom trailer at an evening event"
        className="absolute inset-0 brightness-110"
        style={{
          backgroundImage: "url('/images/2-stall-trailer-intro.jpg')",
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'max(100%, 150svh) auto',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-28 pb-16 sm:px-8 md:px-8 md:pt-32">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-black/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            <Star className="size-3.5 fill-gold" aria-hidden="true" />
            Premium Event Sanitation
          </span>
          <h1 className="mt-6 font-serif text-4xl leading-[1.05] font-semibold text-balance text-white sm:text-6xl">
            Luxury Restrooms. Wherever You Celebrate.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
            Premium portable restroom solutions for events, businesses, and
            special occasions.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#deposit"
              className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-base font-semibold text-black shadow-lg transition-colors hover:bg-gold/90"
            >
              Make a Deposit
            </a>
            <a
              href="#availability"
              className="inline-flex items-center justify-center rounded-full border border-white/40 bg-black/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              Check Availability
            </a>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-white/25 pt-6 text-white">
            <div>
              <dd className="font-serif text-2xl text-gold sm:text-3xl">Spotless</dd>
              <dt className="mt-1 text-xs uppercase tracking-wide text-white/70">
                Professionally cleaned
              </dt>
            </div>
            <div>
              <dd className="font-serif text-2xl text-gold sm:text-3xl">On Time</dd>
              <dt className="mt-1 text-xs uppercase tracking-wide text-white/70">
                Delivered &amp; picked up
              </dt>
            </div>
            <div>
              <dd className="font-serif text-2xl text-gold sm:text-3xl">Upscale</dd>
              <dt className="mt-1 text-xs uppercase tracking-wide text-white/70">
                Event-ready presentation
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
