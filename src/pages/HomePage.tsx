import { RefObject } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BRAND,
  CREW_CATEGORIES,
  FEATURED_EVENTS,
  HOME_INQUIRY_OPTIONS,
  PageView,
} from '../data/safarisData';
import { Navbar } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { FeaturedEventCard } from '../components/FeaturedEventCard';
import { InquirySection } from '../components/InquirySection';

interface HomePageProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
  selectedEvent: string;
  onSelectEvent: (val: string) => void;
  onPrefillInquiry: (eventVal: string, targetSectionId: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
  resetSignal: number;
}

export function HomePage({
  onNavigate,
  selectedEvent,
  onSelectEvent,
  onPrefillInquiry,
  nameInputRef,
  resetSignal,
}: HomePageProps) {
  return (
    <>
      {/* Hero + White Island Navbar over Party Vibes Background */}
      <div id="top" className="relative overflow-hidden border-b border-light-outline-variant">
        <ResilientImage
          src={BRAND.heroImageUrl}
          alt={BRAND.heroImageAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-light-on-surface/70 via-light-on-surface/60 to-light-on-surface/80"
          aria-hidden="true"
        />

        {/* White Island Navbar */}
        <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5">
          <Navbar activeView="home" onNavigate={onNavigate} />
        </div>

        {/* Hero Content (Centered) */}
        <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5 md:gap-6">
            <div className="flex flex-col items-center gap-3 md:gap-4">
              <span
                className="animate-hero-in font-label text-label-sm text-light-on-primary uppercase tracking-wider"
                style={{ animationDelay: '0ms' }}
              >
                Kampala &amp; Beyond · Tours &amp; Travel
              </span>
              <h1
                className="animate-hero-in font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance"
                style={{ animationDelay: '80ms' }}
              >
                Short road trips, weekend hangouts, and seasonal parties.
              </h1>
              <p
                className="animate-hero-in font-body text-body-md sm:text-body-lg text-light-on-primary/90 max-w-prose mx-auto text-pretty"
                style={{ animationDelay: '160ms' }}
              >
                We are a Ugandan travel and event crew putting together day trips, friendly matches, and seasonal linkups like Boxing Day Bonanza and Mada Madness—with clean transport and straightforward plans.
              </p>
            </div>

            <div
              className="animate-hero-in w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-2"
              style={{ animationDelay: '240ms' }}
            >
              <button
                type="button"
                onClick={() => onNavigate('home', 'booking-form')}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-light-primary text-light-on-primary px-6 py-3 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-on-surface cursor-pointer"
              >
                Book a Spot
              </button>

              <button
                type="button"
                onClick={() => onNavigate('events', 'top')}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-6 py-3 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-on-surface cursor-pointer"
              >
                See Upcoming Events
              </button>
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1">
        {/* Featured Events Block: Boxing Day Bonanza & Mada Madness */}
        <section id="events" className="bg-light-surface-container-low border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14 md:py-20 flex flex-col gap-8 md:gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-4 border-b border-light-outline-variant pb-5 md:pb-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  Featured Seasonal Events
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Boxing Day Bonanza &amp; Mada Madness
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
                Two of our staple gatherings. Pick an event below to pre-fill your inquiry and hold your spot.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
              {FEATURED_EVENTS.map((event) => (
                <FeaturedEventCard
                  key={event.id}
                  event={event}
                  variant="home"
                  onPrefill={(val) => onPrefillInquiry(val, 'booking-form')}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 3 Clean Cards: What We Run (Portrait Photo-Card Layout) */}
        <section id="trips" className="border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14 md:py-20 flex flex-col gap-6 sm:gap-8 md:gap-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
              <div className="flex flex-col gap-2 max-w-2xl">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Three ways to link up with the crew
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Short trips, seasonal hangouts, and custom group outings across Uganda.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('events', 'top')}
                className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shrink-0 w-fit whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface cursor-pointer"
              >
                <span>View All</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
              {CREW_CATEGORIES.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onPrefillInquiry(card.prefillValue, 'booking-form')}
                  className="group relative aspect-[4/3] sm:aspect-[3/4] w-full rounded-xl overflow-hidden border border-light-outline-variant text-left transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.015] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface cursor-pointer"
                >
                  <ResilientImage
                    src={card.image}
                    alt={card.alt}
                    fallbackTitle={card.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-light-on-surface/85 via-light-on-surface/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative h-full p-5 sm:p-6 flex items-end justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-title-lg text-light-on-primary">
                        {card.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-primary/90">
                        {card.subtitle}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-light-surface/20 border border-light-on-primary/40 flex items-center justify-center text-light-on-primary shrink-0 transition-colors duration-state-change group-hover:bg-light-primary group-hover:border-light-primary">
                      <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Inquiry Form */}
        <InquirySection
          variant="home"
          sectionId="booking-form"
          options={HOME_INQUIRY_OPTIONS}
          selectedEvent={selectedEvent}
          onSelectEvent={onSelectEvent}
          nameInputRef={nameInputRef}
          resetSignal={resetSignal}
        />
      </main>
    </>
  );
}
