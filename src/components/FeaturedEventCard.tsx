import { ArrowRight } from 'lucide-react';
import { FeaturedEvent } from '../data/safarisData';
import { ResilientImage } from './ResilientImage';

interface FeaturedEventCardProps {
  event: FeaturedEvent;
  variant: 'home' | 'events';
  onPrefill: (eventValue: string) => void;
}

export function FeaturedEventCard({
  event,
  variant,
  onPrefill,
}: FeaturedEventCardProps) {
  const schedule = variant === 'home' ? event.scheduleHome : event.scheduleEvents;
  const location = variant === 'home' ? event.locationHome : event.locationEvents;
  const description =
    variant === 'home' ? event.descriptionHome : event.descriptionEvents;
  const footerNote =
    variant === 'home' ? event.footerNoteHome : event.footerNoteEvents;

  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.015] will-change-transform">
      <div className="flex flex-col">
        <ResilientImage
          src={event.image}
          alt={event.alt}
          fallbackTitle={event.title}
          className="w-full aspect-video object-cover border-b border-light-outline-variant"
        />
        <div className="p-5 md:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              {schedule}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap shrink-0">
              {location}
            </span>
          </div>

          <h3 className="font-headline text-headline-md text-light-on-surface">
            {event.title}
          </h3>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {description}
          </p>

          {variant === 'home' && (
            <dl className="grid grid-cols-2 gap-3 sm:gap-4 pt-2 border-t border-light-outline-variant">
              <div className="flex flex-col gap-0.5">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  {event.detailLeftLabel}
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface tabular-nums">
                  {event.detailLeftValue}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  {event.detailRightLabel}
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface">
                  {event.detailRightValue}
                </dd>
              </div>
            </dl>
          )}

          <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
              Fees
            </span>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {event.fees.map((tier) => {
                const labelToneClass =
                  tier.tone === 'secondary'
                    ? 'text-light-secondary'
                    : tier.tone === 'primary'
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant';

                return (
                  <div
                    key={tier.label}
                    className="bg-light-surface-container-low border border-light-outline-variant rounded px-3 py-2 flex items-center justify-between sm:flex-col sm:items-start gap-1"
                  >
                    <dt className={`font-label text-label-sm ${labelToneClass}`}>
                      {tier.label}
                    </dt>
                    <dd className="font-mono text-mono-sm text-light-on-surface tabular-nums whitespace-nowrap">
                      {tier.amount}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>

      <footer className="px-5 md:px-6 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          {footerNote}
        </span>
        <button
          type="button"
          onClick={() => onPrefill(event.prefillValue)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-4 py-2.5 sm:py-2 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap cursor-pointer"
        >
          <span>{event.ctaLabel}</span>
          <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}
