import { ShieldCheck } from 'lucide-react'
import { useBusiness } from '@/hooks/useBusiness'
import { images } from '@/data/images'
import { formatDuration, formatPrice } from '@/lib/time'
import type { Service } from '@/types/database'

interface Stage {
  title: string
  body: string
  service?: Service
}

/** One service in plain words, straight from the database: "Initial Consultation · 45 min · $95". */
function serviceLine(s: Service) {
  const price = formatPrice(s.price)
  return `${s.name} · ${formatDuration(s.duration_minutes)}${price ? ` · ${price}` : ''}`
}

/**
 * The signature section: what a first visit involves, as a calm vertical timeline.
 * Plain words and no promises; lengths and prices come from the services table.
 */
export function FirstVisit() {
  const { services } = useBusiness()
  const first = services.find((s) => /initial|first|consult/i.test(s.name)) ?? services[0]
  const followUp = services.find((s) => /follow-?up/i.test(s.name))

  const stages: Stage[] = [
    {
      title: 'Arrive and talk',
      body: 'Arrive a few minutes early. You start by talking through what brings you in, your day-to-day routine and any questions you have.',
      service: first,
    },
    {
      title: 'A gentle assessment',
      body: 'The chiropractor looks at your posture and how you move, and explains what they’re checking as they go. You can ask to pause at any time.',
    },
    {
      title: 'Discuss your options',
      body: 'You hear, in plain words, what care could involve, how many visits might make sense and what each one costs. Nothing starts until you’re comfortable.',
    },
    {
      title: 'Follow-up visits, if you choose',
      body: 'If you’d like to continue, follow-up visits are requested the same way, at times that suit you. You can change your plans at any point.',
      service: followUp,
    },
  ]

  return (
    <section id="first-visit" aria-labelledby="first-visit-title" className="scroll-mt-24 px-2 sm:px-4">
      <div className="mx-auto max-w-[84rem] rounded-[32px] bg-band sm:rounded-[44px]">
        <div className="wrap grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Your first visit</p>
              <h2 id="first-visit-title" className="mt-3 text-[32px] font-bold sm:text-[42px]">
                What to expect, step by step
              </h2>
              <p className="mt-4 max-w-[30rem] text-[17px] leading-relaxed text-ink-muted">
                New to chiropractic care, or to this practice? Here is how a first appointment usually goes, so
                nothing comes as a surprise.
              </p>
              <figure className="mt-8 hidden overflow-hidden rounded-[28px] sm:block">
                <img
                  src={images.firstVisit.src}
                  srcSet={images.firstVisit.srcSet}
                  sizes="(min-width: 1024px) 420px, 90vw"
                  alt={images.firstVisit.alt}
                  width={1200}
                  height={1400}
                  className="aspect-[4/3] w-full object-cover object-[center_30%] lg:aspect-[5/4]"
                />
              </figure>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="relative">
              {stages.map((s, i) => (
                <li key={s.title} className="relative grid grid-cols-[48px_1fr] gap-5 pb-10 last:pb-0 sm:grid-cols-[56px_1fr] sm:gap-7 sm:pb-12">
                  {i < stages.length - 1 && (
                    <span className="absolute bottom-0 left-[23px] top-[52px] w-[2px] rounded-full bg-sage-line sm:left-[27px] sm:top-[60px]" aria-hidden="true" />
                  )}
                  <span
                    className={`tnum relative flex h-12 w-12 items-center justify-center rounded-full text-[18px] font-bold sm:h-14 sm:w-14 sm:text-[20px] ${
                      i === 0 ? 'bg-primary text-white' : 'border-2 border-sage-line bg-page text-primary'
                    }`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="pt-1.5 sm:pt-2.5">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent-ink">Step {i + 1}</p>
                    <h3 className="mt-1 text-[22px] font-semibold sm:text-[24px]">{s.title}</h3>
                    <p className="mt-2 max-w-[36rem] text-[17px] leading-relaxed text-ink-muted">{s.body}</p>
                    {s.service && (
                      <p className="tnum mt-4 inline-flex rounded-full bg-page px-4 py-2 text-[15px] font-semibold text-ink">
                        {serviceLine(s.service)}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-12 flex gap-3 rounded-2xl bg-page px-5 py-4 text-[15px] leading-relaxed text-ink">
              <ShieldCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
              <span>
                The booking form only asks for your name and how to reach you. Health questions are discussed in
                person, never through this website.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
