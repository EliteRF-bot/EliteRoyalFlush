import { Star } from 'lucide-react'

const reviews = [
  { name: 'Sarah M.', event: 'Wedding in Temecula', translation: '', quote: 'The trailer was spotless, elegant, and smelled amazing. Our guests kept asking where we found it!' },
  { name: 'James R.', event: 'Corporate Event in San Diego', translation: '', quote: 'Professional from start to finish. On-time delivery, flawless setup, and the nicest restrooms our team has ever used at an event.' },
  { name: 'Elena T.', event: 'Quinceañera in Imperial', translation: '', quote: 'Worth every penny. Climate control, running water, beautiful finishes — it felt like a hotel bathroom.' },
  { name: 'David & Priya K.', event: 'Wedding in Palm Springs', translation: '', quote: 'Booking was easy and communication was excellent. The trailer was immaculate and made our wedding day so much smoother.' },
  { name: 'Esmeralda', event: 'Birthday Party', quote: 'Los baños super bonitos, limpios y oliendo rico! El servicio fue espectacular y los dueños muy atentos en todo momento. Algo diferente para tus eventos y nos ayudo a mantener limpio el baño de la casa. Se los recomiendo al 100%! Sin duda los volvería a contratar.', translation: 'The restrooms were super pretty, clean, and smelled great! The service was spectacular and the owners were very attentive at all times. Something different for your events, and it helped us keep the house bathroom clean. I recommend them 100%! Without a doubt, I would hire them again.' },
]

export function HomeReviewsSection() {
  return (
    <section id="reviews" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Client Reviews</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">What Our Clients Say</h2>
          <p className="mt-4 text-lg leading-relaxed text-black/70">Real feedback from weddings, celebrations, and events across Southern California.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.name} className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
              <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (<Star key={index} className="size-4 fill-gold" aria-hidden="true" />))}
              </div>
              <blockquote className="mt-4 leading-relaxed">&ldquo;{review.quote}&rdquo;</blockquote>
              {review.translation ? (<p className="mt-3 text-sm leading-relaxed text-black/60"><span className="font-semibold">English translation:</span> &ldquo;{review.translation}&rdquo;</p>) : null}
              <figcaption className="mt-5">
                <p className="font-serif text-lg">{review.name}</p>
                <p className="text-sm text-black/60">{review.event}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10">
          <a href="/reviews" className="font-bold text-gold underline underline-offset-4">Read more reviews</a>
        </div>
      </div>
    </section>
  )
}
