import { useMemo } from 'react'
import { CalendarCheck } from 'lucide-react'
import { useBusiness } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { businessNow, businessToday, dateKey } from '@/lib/businessTime'
import { openDays, slotsForDay } from '@/lib/availability'
import { formatClock, formatDateKey, minutesOf } from '@/lib/time'

/**
 * The real next free time for the first visit (the first service in the list), worked out
 * from the same busy times and rules as the booking form. Shown only when it is known — never a guess.
 */
export function NextAvailable() {
  const { setup, services, hours, blocked, busy, settings, timeZone } = useBusiness()
  const { requestBooking } = useBookingIntent()
  const service = services[0]

  const next = useMemo(() => {
    if (setup !== 'ready' || !timeZone || !service || busy.status !== 'ready') return null
    const now = businessNow(timeZone)
    for (const day of openDays(hours, blocked, businessToday(timeZone), 30)) {
      const key = dateKey(day)
      if (key > busy.to) break
      const slots = slotsForDay({ day, service, hours, blocked, busy: busy.slots, settings, now })
      if (slots.length) return { key, start: slots[0].start }
    }
    return null
  }, [setup, timeZone, service, busy, hours, blocked, settings])

  if (setup === 'loading' || (setup === 'ready' && busy.status !== 'ready' && busy.status !== 'error')) {
    return (
      <div className="flex items-center gap-4 border-t border-line pt-5" aria-hidden="true">
        <div className="skeleton h-10 w-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-40" />
          <div className="skeleton h-5 w-56" />
        </div>
      </div>
    )
  }
  if (!next || !service) return null

  return (
    <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
          <CalendarCheck size={18} aria-hidden="true" />
        </span>
        <p className="leading-snug">
          <span className="block text-[14px] text-ink-muted">Next free time · {service.name}</span>
          <span className="tnum block text-[17px] font-semibold text-ink">
            {formatDateKey(next.key, 'short')} · {formatClock(next.start)}
          </span>
        </p>
      </div>
      <button
        type="button"
        className="btn-quiet self-start sm:self-auto"
        onClick={() => requestBooking({ serviceId: service.id, date: next.key, startMinutes: minutesOf(next.start) })}
      >
        Request this time
      </button>
    </div>
  )
}
