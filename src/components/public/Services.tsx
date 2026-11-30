import { ArrowRight } from 'lucide-react'
import { useBusiness } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { imageForService } from '@/data/images'
import { formatDuration, formatPrice } from '@/lib/time'
import type { Service } from '@/types/database'

/**
 * A short list led by the first visit: the initial consultation is featured on its own,
 * then follow-up visits and everything else, each with its length and price.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const [lead, ...rest] = services

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24">
      <div className="wrap py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">Services</p>
            <h2 id="services-title" className="mt-3 text-[32px] font-bold sm:text-[42px]">
              Visits, lengths and prices
            </h2>
          </div>
          <p className="text-[17px] leading-relaxed text-ink-muted lg:col-span-5">
            Every visit shows how long it takes and what it costs before you book. New here? Start with the
            first visit below.
          </p>
        </div>

        {setup === 'loading' ? (
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12" aria-label="Loading services">
            <div className="skeleton h-[460px] rounded-[32px] lg:col-span-5" />
            <div className="space-y-4 lg:col-span-7">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} className="flex gap-5 border-b border-line pb-5">
                  <div className="skeleton h-16 w-16 shrink-0 rounded-2xl" />
                  <div className="flex-1 space-y-2.5 pt-1">
                    <div className="skeleton h-5 w-1/2" />
                    <div className="skeleton h-4 w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : setup !== 'ready' && !services.length ? (
          <p className="mt-12 rounded-2xl bg-band px-6 py-5 text-ink-muted">
            Our list of services will appear here soon. In the meantime, please call us to book.
          </p>
        ) : !lead ? (
          <p className="mt-12 rounded-2xl bg-band px-6 py-5 text-ink-muted">
            No services are open for online booking right now. Please call us and we’ll help you find a time.
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Featured service={lead} />
            {rest.length > 0 && (
              <div className="lg:col-span-7">
                <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Follow-up and other visits</h3>
                <ul className="mt-2">
                  {rest.map((s) => (
                    <Row key={s.id} service={s} />
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

function Meta({ service, large = false }: { service: Service; large?: boolean }) {
  const price = formatPrice(service.price)
  return (
    <p className={`tnum flex items-baseline gap-3 text-ink ${large ? 'text-[19px]' : 'text-[16px]'}`}>
      <span>{formatDuration(service.duration_minutes)}</span>
      {price && (
        <>
          <span className="h-1 w-1 self-center rounded-full bg-accent" aria-hidden="true" />
          <span className="font-bold">{price}</span>
        </>
      )}
    </p>
  )
}

function Featured({ service }: { service: Service }) {
  const { requestBooking } = useBookingIntent()
  const img = imageForService(service.name)
  return (
    <article className="overflow-hidden rounded-[32px] border border-line bg-white lg:col-span-5 lg:self-start">
      <img
        src={img.src}
        alt={img.alt}
        width={960}
        height={720}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover"
      />
      <div className="p-6 sm:p-8">
        <p className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-[13px] font-semibold text-accent-ink">Start here</p>
        <h3 className="mt-4 text-[26px] font-bold sm:text-[28px]">{service.name}</h3>
        {service.description && <p className="mt-2 text-[17px] leading-relaxed text-ink-muted">{service.description}</p>}
        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Meta service={service} large />
          <button
            type="button"
            onClick={() => requestBooking({ serviceId: service.id })}
            className="btn-primary h-[50px] px-6"
            aria-label={`Book ${service.name}`}
          >
            Book this visit
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

function Row({ service }: { service: Service }) {
  const { requestBooking } = useBookingIntent()
  const img = imageForService(service.name)
  return (
    <li className="group grid grid-cols-[56px_1fr] gap-4 border-b border-line py-5 last:border-0 sm:grid-cols-[64px_1fr_auto] sm:items-center sm:gap-5">
      <img src={img.src} alt="" width={128} height={128} loading="lazy" className="h-14 w-14 rounded-2xl object-cover sm:h-16 sm:w-16" />
      <div className="min-w-0">
        <h4 className="text-[19px] font-semibold">{service.name}</h4>
        {service.description && <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{service.description}</p>}
        <div className="mt-2 sm:hidden">
          <Meta service={service} />
        </div>
      </div>
      <div className="col-start-2 flex items-center justify-between gap-4 sm:col-start-3 sm:flex-col sm:items-end sm:gap-1">
        <div className="hidden sm:block">
          <Meta service={service} />
        </div>
        <button
          type="button"
          onClick={() => requestBooking({ serviceId: service.id })}
          className="btn-quiet -ml-3 sm:-mr-3 sm:ml-0"
          aria-label={`Book ${service.name}`}
        >
          Book
          <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </li>
  )
}
