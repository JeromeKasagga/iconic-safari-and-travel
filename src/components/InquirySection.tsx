import { FormEvent, RefObject, useEffect, useState } from 'react';
import { ArrowRight, AtSign, CheckCircle2, Phone } from 'lucide-react';
import { BRAND } from '../data/safarisData';

export interface SelectOption {
  value: string;
  label: string;
}

interface InquirySectionProps {
  variant: 'home' | 'events';
  sectionId: string;
  options: SelectOption[];
  selectedEvent: string;
  onSelectEvent: (value: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
  resetSignal: number;
}

export function InquirySection({
  variant,
  sectionId,
  options,
  selectedEvent,
  onSelectEvent,
  nameInputRef,
  resetSignal,
}: InquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [people, setPeople] = useState('2');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (resetSignal > 0) {
      setSubmittedSummary(null);
      setErrorMsg('');
    }
  }, [resetSignal]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const digitsCount = trimmedPhone.replace(/\D/g, '').length;

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg(
        variant === 'home'
          ? 'Please enter your full name and phone or WhatsApp number so we can reach you.'
          : 'Please enter your name and phone or WhatsApp number.'
      );
      return;
    }

    if (digitsCount < 7) {
      setErrorMsg('Please enter a valid phone or WhatsApp number (at least 7 digits).');
      return;
    }

    const countNum = Math.max(1, parseInt(people, 10) || 1);
    const peopleText = `${countNum} ${countNum === 1 ? 'person' : 'people'}`;
    setErrorMsg('');

    if (variant === 'home') {
      setSubmittedSummary(
        `Thanks, ${trimmedName}. We have noted your inquiry for ${selectedEvent} (${peopleText}) and will reach out on ${trimmedPhone} with pickup and confirmation details.`
      );
    } else {
      setSubmittedSummary(
        `Thanks, ${trimmedName}. We have your inquiry for ${selectedEvent} (${peopleText}) and will message you on ${trimmedPhone}.`
      );
    }
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setPeople('2');
    setNotes('');
    setErrorMsg('');
    setSubmittedSummary(null);
  };

  if (variant === 'home') {
    return (
      <section id={sectionId} className="bg-light-surface-container-low">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Context & Direct Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-6 md:gap-8">
            <div className="flex flex-col gap-2.5 md:gap-3">
              <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                No Online Checkout Required
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Book a spot or ask about a trip
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Send your details here and someone from the crew will reply on WhatsApp or give you a call to confirm availability, pickup points, and contribution details.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 md:p-6 flex flex-col gap-4 md:gap-5">
              <h3 className="font-title text-title-md text-light-on-surface">
                Direct Contact
              </h3>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Phone &amp; WhatsApp
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-mono-sm text-light-on-surface tabular-nums">
                    <a
                      href={BRAND.phones[0].href}
                      className="hover:text-light-primary underline decoration-light-outline-variant underline-offset-4"
                    >
                      {BRAND.phones[0].display}
                    </a>
                    <span className="text-light-outline" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={BRAND.phones[1].href}
                      className="hover:text-light-primary underline decoration-light-outline-variant underline-offset-4"
                    >
                      {BRAND.phones[1].display}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 md:pt-4 border-t border-light-outline-variant">
                <AtSign className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Instagram &amp; Socials
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface">
                    {BRAND.handle}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 sm:p-6 md:p-8">
              {submittedSummary ? (
                <div className="flex flex-col gap-5 py-2 md:py-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-light-primary">
                    <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      Inquiry received
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {submittedSummary}
                  </p>
                  <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Need an immediate reply?
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                      Call or WhatsApp {BRAND.phones[0].display} / {BRAND.phones[1].display}
                    </span>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent text-light-on-surface border border-light-outline px-5 py-2.5 rounded font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 md:gap-6" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Full Name
                      </span>
                      <input
                        ref={nameInputRef}
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sarah Namukasa"
                        className="w-full bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant rounded px-4 py-3 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Phone / WhatsApp
                      </span>
                      <div className="relative flex items-center">
                        <Phone
                          className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          name="phone"
                          type="tel"
                          required
                          inputMode="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="0744 223 167"
                          className="w-full bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant rounded pl-10 pr-4 py-3 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change"
                        />
                      </div>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Event or Trip Type
                      </span>
                      <select
                        name="eventType"
                        value={selectedEvent}
                        onChange={(e) => onSelectEvent(e.target.value)}
                        className="w-full bg-light-surface text-light-on-surface border border-light-outline-variant rounded px-4 py-3 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change"
                      >
                        {options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Number of People
                      </span>
                      <input
                        name="people"
                        type="number"
                        min={1}
                        max={100}
                        required
                        value={people}
                        onChange={(e) => setPeople(e.target.value)}
                        className="w-full bg-light-surface text-light-on-surface border border-light-outline-variant rounded px-4 py-3 font-body text-body-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-light-on-surface">
                      Notes / Pickup Location
                    </span>
                    <textarea
                      name="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred pickup spot (e.g. Kampala CBD, Ntinda, Acacia) or any questions for the crew."
                      className="w-full bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant rounded px-4 py-3 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change"
                    />
                  </label>

                  {errorMsg && (
                    <div
                      className="bg-light-error-container text-light-on-error-container px-4 py-3 rounded font-body text-body-sm"
                      role="alert"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-1 md:pt-2">
                    <span className="font-body text-body-sm text-light-on-surface-variant text-center sm:text-left">
                      We confirm spots directly via WhatsApp or call.
                    </span>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface-container-lowest cursor-pointer"
                    >
                      <span>Send Inquiry</span>
                      <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={sectionId} className="bg-light-surface-container-low">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3 md:gap-4">
          <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
            Hold Your Spot
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Send a quick spot inquiry
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            No online payment needed. Pick an event or trip, share your WhatsApp number, and we will confirm seats and pickup details directly.
          </p>
          <div className="pt-1 md:pt-2 font-mono text-mono-sm text-light-on-surface tabular-nums">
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
            {' · '}
            <span>{BRAND.handle}</span>
          </div>
        </div>

        <div className="lg:col-span-7 w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 sm:p-6 md:p-8">
          {submittedSummary ? (
            <div className="flex flex-col gap-4 py-2" role="status" aria-live="polite">
              <div className="flex items-center gap-3 text-light-primary">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Inquiry received
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {submittedSummary}
              </p>
              <div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center border border-light-outline text-light-on-surface px-4 py-2 rounded font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Full Name
                  </span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Brian Kato"
                    className="w-full bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant rounded px-4 py-3 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Phone / WhatsApp
                  </span>
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0744 223 167"
                    className="w-full bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant rounded px-4 py-3 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Event or Trip
                  </span>
                  <select
                    value={selectedEvent}
                    onChange={(e) => onSelectEvent(e.target.value)}
                    className="w-full bg-light-surface text-light-on-surface border border-light-outline-variant rounded px-4 py-3 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change"
                  >
                    {options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Number of People
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={people}
                    onChange={(e) => setPeople(e.target.value)}
                    className="w-full bg-light-surface text-light-on-surface border border-light-outline-variant rounded px-4 py-3 font-body text-body-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change"
                  />
                </label>
              </div>

              {errorMsg && (
                <div
                  className="bg-light-error-container text-light-on-error-container px-4 py-3 rounded font-body text-body-sm"
                  role="alert"
                >
                  {errorMsg}
                </div>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  <span>Send Inquiry</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
