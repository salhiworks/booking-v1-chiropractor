import { useEffect } from 'react'
import { BusinessProvider, useBusinessIdentity } from '@/hooks/useBusiness'
import { BookingIntentProvider } from '@/hooks/useBookingIntent'
import { SiteHeader } from '@/components/public/SiteHeader'
import { Hero } from '@/components/public/Hero'
import { FirstVisit } from '@/components/public/FirstVisit'
import { Services } from '@/components/public/Services'
import { Booking } from '@/components/public/Booking'
import { LocationCard } from '@/components/public/LocationCard'
import { Footer } from '@/components/public/Footer'
import { SITE } from '@/config'

function DocumentTitle() {
  const { name } = useBusinessIdentity()
  useEffect(() => {
    document.title = `${name || SITE.fallbackName} — Book your appointment`
  }, [name])
  return null
}

export default function Home() {
  return (
    <BusinessProvider>
      <BookingIntentProvider>
        <DocumentTitle />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <FirstVisit />
          <Services />
          {/* Booking with the address, phone and hours beside it (stacked on phones). */}
          <div className="border-t border-line">
            <div className="wrap grid grid-cols-1 gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
              <div className="min-w-0 lg:col-span-8">
                <Booking />
              </div>
              <div className="lg:col-span-4 lg:pt-[9.5rem]">
                <LocationCard />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </BookingIntentProvider>
    </BusinessProvider>
  )
}
