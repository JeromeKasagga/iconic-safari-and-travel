import { useCallback, useEffect, useRef, useState } from 'react';
import {
  EVENTS_INQUIRY_OPTIONS,
  HOME_INQUIRY_OPTIONS,
  PageView,
} from './data/safarisData';
import { HomePage } from './pages/HomePage';
import { UpcomingEventsPage } from './pages/UpcomingEventsPage';
import { Footer } from './components/Footer';

function getInitialView(): PageView {
  if (typeof window !== 'undefined' && window.location.hash.startsWith('#events-trips')) {
    return 'events';
  }
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>(getInitialView);
  const [selectedHomeEvent, setSelectedHomeEvent] = useState<string>(
    HOME_INQUIRY_OPTIONS[0].value
  );
  const [selectedEventsTrip, setSelectedEventsTrip] = useState<string>(
    EVENTS_INQUIRY_OPTIONS[0].value
  );
  const [resetSignal, setResetSignal] = useState(0);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const nextView: PageView = window.location.hash.startsWith('#events-trips')
        ? 'events'
        : 'home';
      setActiveView(nextView);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }, []);

  const handleNavigate = useCallback(
    (view: PageView, sectionId?: string) => {
      if (view !== activeView) {
        setActiveView(view);
        const nextHash = view === 'events' ? '#events-trips' : '#home';
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
        setTimeout(() => {
          scrollToSection(sectionId);
        }, 40);
      } else {
        scrollToSection(sectionId);
      }
    },
    [activeView, scrollToSection]
  );

  const handlePrefillInquiry = useCallback(
    (eventVal: string, targetSectionId: string) => {
      if (activeView === 'home') {
        setSelectedHomeEvent(eventVal);
      } else {
        setSelectedEventsTrip(eventVal);
      }
      setResetSignal((n) => n + 1);
      scrollToSection(targetSectionId);
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 250);
    },
    [activeView, scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      {activeView === 'home' ? (
        <HomePage
          onNavigate={handleNavigate}
          selectedEvent={selectedHomeEvent}
          onSelectEvent={setSelectedHomeEvent}
          onPrefillInquiry={handlePrefillInquiry}
          nameInputRef={nameInputRef}
          resetSignal={resetSignal}
        />
      ) : (
        <UpcomingEventsPage
          onNavigate={handleNavigate}
          selectedEvent={selectedEventsTrip}
          onSelectEvent={setSelectedEventsTrip}
          onPrefillInquiry={handlePrefillInquiry}
          nameInputRef={nameInputRef}
          resetSignal={resetSignal}
        />
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
