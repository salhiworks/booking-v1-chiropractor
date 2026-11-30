import { Link } from 'react-router-dom'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { mapsHref, telHref } from '@/lib/links'
import { formatDbTime, WEEK_ORDER, WEEKDAYS } from '@/lib/time'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

/** Groups days with the same hours: "Monday – Thursday 9:00 AM – 5:00 PM". */
function hourGroups(hours: ReturnType<typeof useBusiness>['hours']) {
  const rows = WEEK_ORDER.map((d) => {
    const h = hours.find((x) => x.weekday === d)
    const label = h?.is_open && h.start_time && h.end_time ? `${formatDbTime(h.start_time)} – ${formatDbTime(h.end_time)}` : null
    return { d, label }
  })
  const groups: { from: number; to: number; label: string | null }[] = []
  for (const r of rows) {
    const last = groups[groups.length - 1]
    if (last && last.label === r.label) last.to = r.d
    else groups.push({ from: r.d, to: r.d, label: r.label })
  }
  return groups.filter((g) => g.label)
}

export function Footer() {
  const { hours } = useBusiness()
  const { name, phone, email, address } = useBusinessIdentity()
  const groups = hourGroups(hours)
  const year = new Date().getFullYear()

  return (
    <footer className="on-dark rounded-t-[32px] bg-primary-deep text-[#D8DFEF] sm:rounded-t-[44px]">
      <div className="wrap grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <BrandMark onDark />
            <p className="font-display text-[19px] font-bold text-white">{name || SITE.fallbackName}</p>
          </div>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed">
            Request a visit online any time. The practice confirms every request before it is final.
          </p>
          <a href="#book" className="btn mt-6 bg-white text-primary-deep hover:bg-accent-soft">
            Book your appointment
          </a>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-[14px] font-semibold uppercase tracking-[0.12em] text-accent-soft">Visit</h2>
          {address ? (
            <p className="mt-3 text-[15px] leading-relaxed">
              {address}
              <br />
              <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="font-semibold text-white underline-offset-4 hover:underline">
                Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </p>
          ) : null}
          <ul className="mt-3 space-y-1 text-[15px]">
            {phone && (
              <li>
                <a href={telHref(phone)} className="tnum text-white hover:underline">
                  {phone}
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="break-words text-white hover:underline">
                  {email}
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <h2 className="font-display text-[14px] font-semibold uppercase tracking-[0.12em] text-accent-soft">Opening hours</h2>
          {groups.length ? (
            <ul className="mt-3 space-y-1.5 text-[15px]">
              {groups.map((g) => (
                <li key={g.from} className="flex flex-wrap justify-between gap-x-6">
                  <span>{g.from === g.to ? WEEKDAYS[g.from] : `${WEEKDAYS[g.from]} – ${WEEKDAYS[g.to]}`}</span>
                  <span className="tnum text-white">{g.label}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[15px]">See the opening hours above.</p>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 text-[14px] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {name || SITE.fallbackName}
          </p>
          <Link to="/admin" className="inline-flex min-h-[44px] items-center text-[#D8DFEF] underline-offset-4 hover:text-white hover:underline">
            Practice team sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
