import { ArrowDown, ArrowRight } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { images } from '@/data/images'
import { NextAvailable } from './NextAvailable'

/**
 * A wide, bright consultation photo with a stone panel set into its lower-left corner:
 * the text never sits on the photo, so it stays readable at every size.
 */
export function Hero() {
  const { setup } = useBusiness()
  const { name } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()

  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-28">
      <div className="wrap relative pb-14 pt-3 sm:pt-5 lg:pb-20">
        <figure className="overflow-hidden rounded-[28px] bg-band sm:rounded-[36px] lg:ml-[36%]">
          <img
            src={images.hero.src}
            srcSet={images.hero.srcSet}
            sizes="(min-width: 1024px) 64vw, 100vw"
            alt={images.hero.alt}
            width={1600}
            height={900}
            fetchPriority="high"
            className="aspect-[5/4] w-full object-cover object-[70%_center] sm:aspect-[16/9] lg:aspect-auto lg:h-[680px] lg:object-[72%_center]"
          />
        </figure>

        <div className="relative -mt-12 w-[94%] rounded-tr-[28px] bg-page pr-5 pt-7 sm:-mt-24 sm:w-[78%] sm:rounded-tr-[36px] sm:pr-10 sm:pt-10 lg:absolute lg:bottom-20 lg:left-8 lg:mt-0 lg:w-[540px] lg:pb-0 xl:w-[560px]">
          <p className="flex min-h-[26px] items-center gap-2.5 text-[17px] font-semibold text-primary">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span className="truncate">{name || (setup === 'loading' ? '' : 'Chiropractic care')}</span>
          </p>
          <h1 id="hero-title" className="mt-3 text-[38px] font-bold leading-[1.06] tracking-[-0.025em] sm:text-[50px] lg:text-[52px]">
            Chiropractic care that starts with a conversation.
          </h1>
          <p className="mt-5 max-w-[34rem] text-[18px] leading-relaxed text-ink-muted">
            Your first visit is time to talk and a gentle look at how you move. You’ll hear your options in plain
            words, with the length and price of every visit shown before you book.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button type="button" onClick={() => requestBooking({})} className="btn-primary h-[52px] whitespace-nowrap px-7 text-[16px]">
              Book your appointment
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <a href="#first-visit" className="btn-secondary h-[52px] whitespace-nowrap px-6 text-[16px]">
              What a first visit involves
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-8">
            <NextAvailable />
          </div>
        </div>
      </div>
    </section>
  )
}
