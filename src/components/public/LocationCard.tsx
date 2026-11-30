import { Mail, MapPin, Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { businessToday } from '@/lib/businessTime'
import { mapsHref, telHref } from '@/lib/links'
import { formatDbTime, WEEK_ORDER, WEEKDAYS } from '@/lib/time'

/** Address, phone and opening hours, written plainly, beside the booking form. All from the database. */
export function LocationCard() {
  const { setup, hours, timeZone } = useBusiness()
  const { address, phone, email } = useBusinessIdentity()
  const todayDow = timeZone ? businessToday(timeZone).getDay() : -1
  const loading = setup === 'loading'

  return (
    <section id="location" aria-label="Hours and location" className="scroll-mt-24 lg:sticky lg:top-24">
      <div className="rounded-[28px] bg-band p-6 sm:p-8">
        <h2 id="location-title" className="text-[24px] font-bold">
          Address, phone and hours
        </h2>

        <dl className="mt-6 space-y-5 text-[16px]">
          {loading ? (
            <>
              <div className="skeleton h-5 w-56" />
              <div className="skeleton h-5 w-40" />
            </>
          ) : (
            <>
              {address && (
                <div className="flex gap-3">
                  <dt>
                    <span className="sr-only">Address</span>
                    <MapPin size={19} className="mt-0.5 text-primary" aria-hidden="true" />
                  </dt>
                  <dd>
                    <p className="text-ink">{address}</p>
                    <a
                      href={mapsHref(address)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex min-h-[32px] items-center font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                    </a>
                  </dd>
                </div>
              )}
              {phone && (
                <div className="flex gap-3">
                  <dt>
                    <span className="sr-only">Phone</span>
                    <Phone size={19} className="mt-0.5 text-primary" aria-hidden="true" />
                  </dt>
                  <dd>
                    <a href={telHref(phone)} className="tnum font-semibold text-ink hover:text-primary">
                      {phone}
                    </a>
                  </dd>
                </div>
              )}
              {email && (
                <div className="flex gap-3">
                  <dt>
                    <span className="sr-only">Email</span>
                    <Mail size={19} className="mt-0.5 text-primary" aria-hidden="true" />
                  </dt>
                  <dd className="min-w-0">
                    <a href={`mailto:${email}`} className="break-words text-ink hover:text-primary">
                      {email}
                    </a>
                  </dd>
                </div>
              )}
            </>
          )}
        </dl>

        <h3 className="mt-8 border-t border-sage-line pt-6 text-[18px] font-semibold">Opening hours</h3>
        {loading ? (
          <div className="mt-4 space-y-3" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i} className="skeleton h-5 w-full" />
            ))}
          </div>
        ) : hours.length === 0 ? (
          <p className="mt-3 text-ink-muted">Opening hours will be published soon.</p>
        ) : (
          <table className="mt-2 w-full text-[16px]">
            <caption className="sr-only">Opening hours, Monday to Sunday</caption>
            <tbody>
              {WEEK_ORDER.map((dow) => {
                const h = hours.find((x) => x.weekday === dow)
                const open = h?.is_open && h.start_time && h.end_time
                const today = dow === todayDow
                return (
                  <tr key={dow} className={today ? 'font-semibold' : ''}>
                    <th scope="row" className="py-1.5 pr-3 text-left font-[inherit]">
                      {WEEKDAYS[dow]}
                      {today && (
                        <span className="ml-2 rounded-full bg-page px-2 py-0.5 text-[12px] font-semibold uppercase tracking-wide text-primary">
                          Today
                        </span>
                      )}
                    </th>
                    <td className={`tnum whitespace-nowrap py-1.5 text-right ${open ? 'text-ink' : 'text-ink-muted'}`}>
                      {open ? `${formatDbTime(h!.start_time)} – ${formatDbTime(h!.end_time)}` : 'Closed'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}

        {phone && (
          <p className="mt-6 border-t border-sage-line pt-5 text-[15px] leading-relaxed text-ink-muted">
            Prefer to talk it through? Call{' '}
            <a href={telHref(phone)} className="tnum whitespace-nowrap font-semibold text-primary hover:underline">
              {phone}
            </a>{' '}
            during opening hours.
          </p>
        )}
      </div>
    </section>
  )
}
