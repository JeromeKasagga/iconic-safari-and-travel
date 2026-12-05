import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, PageView } from '../data/safarisData';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  activeView: PageView;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export function Navbar({ activeView, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (view: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  const tripsSectionId = activeView === 'home' ? 'trips' : 'upcoming-trips';
  const bookSectionId = activeView === 'home' ? 'booking-form' : 'quick-inquiry';

  return (
    <header className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl px-4 sm:px-5 py-3 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3 sm:gap-6">
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'top')}
          className="flex items-center gap-2.5 sm:gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer"
        >
          <ResilientImage
            src={BRAND.logoUrl}
            alt="Iconic Safaris Tours & Travel logo"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover shrink-0 border border-light-outline-variant"
          />
          <div className="flex items-baseline gap-2.5">
            <span className="font-headline text-title-md text-light-primary tracking-tight whitespace-nowrap">
              {BRAND.name}
            </span>
            <span className="hidden lg:inline font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
              {BRAND.handle}
            </span>
          </div>
        </button>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() => handleLinkClick('events', 'top')}
            className={`group relative py-1 font-body text-body-md whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
              activeView === 'events'
                ? 'text-light-primary font-semibold'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span>Events</span>
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-0.5 bg-light-primary origin-left transition-transform duration-state-change ease-state-change ${
                activeView === 'events' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(activeView, tripsSectionId)}
            className="group relative py-1 font-body text-body-md text-light-on-surface-variant hover:text-light-primary whitespace-nowrap transition-colors duration-state-change cursor-pointer"
          >
            <span>Trips</span>
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-0 h-0.5 bg-light-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-state-change ease-state-change"
            />
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(activeView, bookSectionId)}
            className="group relative py-1 font-body text-body-md text-light-on-surface-variant hover:text-light-primary whitespace-nowrap transition-colors duration-state-change cursor-pointer"
          >
            <span>Book a Spot</span>
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-0 h-0.5 bg-light-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-state-change ease-state-change"
            />
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick(activeView, bookSectionId)}
            className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-4 sm:px-6 py-2.5 sm:py-3 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface-container-lowest cursor-pointer"
          >
            Book a Spot
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Primary"
          className="md:hidden flex flex-col gap-1 pt-2 border-t border-light-outline-variant"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('events', 'top')}
            className={`text-left py-2.5 px-2 rounded font-body text-body-md hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer ${
              activeView === 'events' ? 'text-light-primary font-semibold' : 'text-light-on-surface'
            }`}
          >
            Events
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(activeView, tripsSectionId)}
            className="text-left py-2.5 px-2 rounded font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
          >
            Trips
          </button>
          <button
            type="button"
            onClick={() =>
              handleLinkClick(activeView === 'home' ? 'events' : 'home')
            }
            className="text-left py-2.5 px-2 rounded font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
          >
            {activeView === 'home' ? 'Upcoming Events & Trips' : 'Back to Homepage'}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(activeView, bookSectionId)}
            className="text-left py-2.5 px-2 rounded font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
          >
            Book a Spot
          </button>
        </nav>
      )}
    </header>
  );
}
