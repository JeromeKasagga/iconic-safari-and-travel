import { BRAND, PageView } from '../data/safarisData';

interface FooterProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-surface border-t border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            className="font-headline text-title-lg text-light-primary text-left w-fit hover:underline underline-offset-4 cursor-pointer"
          >
            {BRAND.fullName}
          </button>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {BRAND.tagline}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-1.5 font-mono text-mono-sm text-light-on-surface-variant pt-3 border-t border-light-outline-variant md:pt-0 md:border-t-0 tabular-nums">
          <span>
            <a
              href={BRAND.phones[0].href}
              className="hover:text-light-primary transition-colors duration-state-change"
            >
              {BRAND.phones[0].display}
            </a>
            {' / '}
            <a
              href={BRAND.phones[1].href}
              className="hover:text-light-primary transition-colors duration-state-change"
            >
              {BRAND.phones[1].display}
            </a>
          </span>
          <span>{BRAND.handle}</span>
        </div>

        <div className="font-body text-body-sm text-light-on-surface-variant">
          <span>Kampala, Uganda</span>
        </div>
      </div>
    </footer>
  );
}
