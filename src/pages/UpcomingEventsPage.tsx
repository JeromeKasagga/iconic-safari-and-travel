import { RefObject, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  EventCategoryFilter,
  EVENTS_INQUIRY_OPTIONS,
  FEATURED_EVENTS,
  PageView,
  UPCOMING_TRIPS,
} from '../data/safarisData';
import { Navbar } from '../components/Navbar';
import { FeaturedEventCard } from '../components/FeaturedEventCard';
import { ResilientImage } from '../components/ResilientImage';
import { InquirySection } from '../components/InquirySection';

interface UpcomingEventsPageProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
  selectedEvent: string;
  onSelectEvent: (val: string) => void;
  onPrefillInquiry: (eventVal: string, targetSectionId: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
  resetSignal: number;
}

const FILTER_TABS: { id: EventCategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'event', label: 'Seasonal Events' },
  { id: 'trip', label: 'Road & Day Trips' },
  { id: 'hangout', label: 'Hangouts & Matches' },
];

export function UpcomingEventsPage({
  onNavigate,
  selectedEvent,
  onSelectEvent,
  onPrefillInquiry,
  nameInputRef,
  resetSignal,
}: UpcomingEventsPageProps) {
  const [activeFilter, setActiveFilter] = useState<EventCategoryFilter>('all');

  const showFeaturedEvents = activeFilter === 'all' || activeFilter === 'event';
  const filteredTrips = UPCOMING_TRIPS.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  return (
    <>
      {/* White Island Navbar (Shared Shell) */}
      <div id="top" className="bg-light-surface-container-low border-b border-light-outline-variant py-3 sm:py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Navbar activeView="events" onNavigate={onNavigate} />
        </div>
      </div>

      <main className="flex-1">
        {/* Page Header & Filter Bar */}
        <section className="border-b border-light-outline-variant bg-light-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 flex flex-col gap-5 sm:gap-6 md:gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="flex flex-col gap-2.5 sm:gap-3 max-w-2xl">
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'top')}
                  className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary w-fit cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to Homepage</span>
                </button>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                  Upcoming Events &amp; Trips
                </h1>
                <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
                  Full schedule of our seasonal parties, short road trips, and weekend hangouts—with clear fees, pickup points, and open spots.
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filter upcoming events and trips"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`px-3.5 sm:px-4 py-2 rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Seasonal Events with Fees (Standard, Early, Couples) */}
        {showFeaturedEvents && (
          <section
            id="featured-events"
            className="bg-light-surface-container-low border-b border-light-outline-variant"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16 flex flex-col gap-6 sm:gap-8">
              <div className="flex flex-col gap-2 border-b border-light-outline-variant pb-4 sm:pb-5">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  Featured Seasonal Events
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Boxing Day Bonanza &amp; Mada Madness
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
                {FEATURED_EVENTS.map((event) => (
                  <FeaturedEventCard
                    key={event.id}
                    event={event}
                    variant="events"
                    onPrefill={(val) => onPrefillInquiry(val, 'quick-inquiry')}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Upcoming Road Trips, Day Runs & Friendly Matches */}
        {filteredTrips.length > 0 && (
          <section
            id="upcoming-trips"
            className="border-b border-light-outline-variant bg-light-surface"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 flex flex-col gap-8 sm:gap-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
                <div className="flex flex-col gap-2">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                    Short Road Trips &amp; Friendly Hangouts
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Weekend runs, forest hikes, and friendly matches across Uganda.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('events', 'quick-inquiry')}
                  className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shrink-0 w-fit whitespace-nowrap cursor-pointer"
                >
                  <span>View More</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>

              <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0 items-stretch">
                {filteredTrips.map((trip) => (
                  <article
                    key={trip.id}
                    className="shrink-0 w-72 sm:w-80 lg:w-auto snap-start bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-4 h-full transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.015] will-change-transform"
                  >
                    <ResilientImage
                      src={trip.image}
                      alt={trip.alt}
                      fallbackTitle={trip.title}
                      className="w-full aspect-[16/10] object-cover rounded-lg"
                    />
                    <div className="flex items-end justify-between gap-3 pt-1">
                      <div className="flex flex-col gap-1">
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {trip.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                          {trip.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onPrefillInquiry(trip.prefillValue, 'quick-inquiry')
                        }
                        aria-label={`Inquire for ${trip.title}`}
                        className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center shrink-0 hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
                      >
                        <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Quick Inquiry Bar */}
        <InquirySection
          variant="events"
          sectionId="quick-inquiry"
          options={EVENTS_INQUIRY_OPTIONS}
          selectedEvent={selectedEvent}
          onSelectEvent={onSelectEvent}
          nameInputRef={nameInputRef}
          resetSignal={resetSignal}
        />
      </main>
    </>
  );
}
