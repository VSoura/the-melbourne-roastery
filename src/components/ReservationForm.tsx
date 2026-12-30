"use client";

import { useState, useRef, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, AlertCircle, Calendar, Clock, Users } from "lucide-react";
import {
  RESERVATION_TIME_SLOTS,
  formatTime12Hour,
  getKolkataTodayISO,
} from "@/lib/validation";
import { CAFE_INFO, buildWhatsAppUrl } from "@/data/cafe-info";

interface SavedReservation {
  id: string;
  reference: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: string;
}

export function ReservationForm() {
  const todayISO = getKolkataTodayISO();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(todayISO);
  const [time, setTime] = useState("18:00");
  const [guests, setGuests] = useState("2");
  const [specialRequests, setSpecialRequests] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<SavedReservation | null>(null);
  const [liveNotice, setLiveNotice] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});
    setLiveNotice("");

    // Client-side validation guard (mirrors server-side Zod checks)
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter your full name.";
    if (!/^[+]?[\d\s\-()]{10,16}$/.test(phone.trim())) {
      nextErrors.phone = "Please enter a valid 10–15 digit phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!date || date < todayISO) {
      nextErrors.date = "Reservations cannot be made for a past date.";
    }
    if (!time) nextErrors.time = "Please select a seating time.";
    const guestCount = Number(guests);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 12) {
      nextErrors.guests = "Please choose between 1 and 12 guests.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError("Please review the highlighted fields before submitting.");
      setLiveNotice("Form has validation errors. Please check the highlighted fields.");
      const firstKey = Object.keys(nextErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          date,
          time,
          guests: guestCount,
          specialRequests,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(
          data.error ?? "We could not save your reservation. Please try again or call the café."
        );
        setLiveNotice(data.error ?? "Reservation request failed.");
        return;
      }

      setConfirmation(data.reservation as SavedReservation);
      setLiveNotice(
        `Reservation request saved with reference ${data.reservation.reference}.`
      );
    } catch {
      setFormError(
        "Unable to reach the reservation server. Please check your connection or message us on WhatsApp."
      );
      setLiveNotice("Network error while saving reservation.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    const waText = `Hello The Melbourne Roastery! I submitted a table reservation request (Ref: ${confirmation.reference}) for ${confirmation.guests} guest(s) on ${confirmation.date} at ${formatTime12Hour(confirmation.time)} under ${confirmation.name}. Could you please confirm availability?`;
    return (
      <div className="border border-botanical/40 bg-linen p-7 sm:p-10" role="status" aria-live="polite">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-botanical" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-botanical">
              Saved · Pending Café Confirmation
            </p>
            <h2 className="mt-1 font-display text-3xl text-espresso-ink">
              Request received, {confirmation.name}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-ink">
              Your reservation request has been stored in our Owner Desk log. Because live floor
              availability is not connected automatically, a team member at AK-30 will confirm your
              table via phone or WhatsApp.
            </p>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-1 gap-5 border-y border-concrete-light py-6 sm:grid-cols-2">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-ink">
              Booking Reference
            </dt>
            <dd className="mt-1 font-mono text-lg font-medium text-espresso-ink">
              {confirmation.reference}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-ink">
              Status
            </dt>
            <dd className="mt-1 inline-flex items-center border border-teak/40 bg-teak/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-teak-deep">
              Pending Confirmation
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-ink">
              Date &amp; Time
            </dt>
            <dd className="mt-1 text-sm font-medium text-espresso-ink">
              {confirmation.date} · {formatTime12Hour(confirmation.time)}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-ink">
              Party Size
            </dt>
            <dd className="mt-1 text-sm font-medium text-espresso-ink">
              {confirmation.guests} {confirmation.guests === 1 ? "Guest" : "Guests"}
            </dd>
          </div>
          {confirmation.specialRequests && (
            <div className="sm:col-span-2">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-ink">
                Special Requests
              </dt>
              <dd className="mt-1 text-sm text-charcoal">{confirmation.specialRequests}</dd>
            </div>
          )}
        </dl>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-botanical px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-linen transition-colors hover:bg-charcoal"
          >
            <MessageCircle className="h-4 w-4" />
            Confirm Faster via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setSpecialRequests("");
            }}
            className="border border-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal hover:bg-plaster-deep"
          >
            Make Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="reservation-form-heading"
      className="border border-concrete-light bg-linen p-6 sm:p-10"
    >
      <h2
        id="reservation-form-heading"
        className="font-display text-2xl font-medium text-espresso-ink sm:text-3xl"
      >
        Request a Table
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-ink">
        Submissions are saved directly to our café booking log as <em>Pending Confirmation</em>.
        Final seating availability is verified by the team at AK-30, Sector 2.
      </p>

      <div aria-live="polite" className="visually-hidden">
        {liveNotice}
      </div>

      {formError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2.5 border border-[#a13426]/40 bg-[#fdf5f3] p-4 text-sm text-[#8a291c]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="res-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Full Name <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "res-name-error" : undefined}
            placeholder="e.g. Ananya Mukherjee"
            className="field-control"
          />
          {fieldErrors.name && (
            <p id="res-name-error" className="mt-1.5 text-xs text-[#8a291c]">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Phone Number <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <input
            id="res-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError("phone");
            }}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "res-phone-error" : undefined}
            placeholder="+91 98300 00000"
            className="field-control"
          />
          {fieldErrors.phone && (
            <p id="res-phone-error" className="mt-1.5 text-xs text-[#8a291c]">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Email Address <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <input
            id="res-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "res-email-error" : undefined}
            placeholder="you@example.com"
            className="field-control"
          />
          {fieldErrors.email && (
            <p id="res-email-error" className="mt-1.5 text-xs text-[#8a291c]">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-date" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            <Calendar className="h-3.5 w-3.5 text-terracotta" />
            Reservation Date <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            required
            min={todayISO}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              clearFieldError("date");
            }}
            aria-invalid={Boolean(fieldErrors.date)}
            aria-describedby={fieldErrors.date ? "res-date-error" : undefined}
            className="field-control"
          />
          {fieldErrors.date && (
            <p id="res-date-error" className="mt-1.5 text-xs text-[#8a291c]">
              {fieldErrors.date}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-time" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            <Clock className="h-3.5 w-3.5 text-terracotta" />
            Seating Time (IST) <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <select
            id="res-time"
            name="time"
            required
            value={time}
            onChange={(e) => {
              setTime(e.target.value);
              clearFieldError("time");
            }}
            aria-invalid={Boolean(fieldErrors.time)}
            aria-describedby={fieldErrors.time ? "res-time-error" : undefined}
            className="field-control"
          >
            {RESERVATION_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {formatTime12Hour(slot)}
              </option>
            ))}
          </select>
          {fieldErrors.time && (
            <p id="res-time-error" className="mt-1.5 text-xs text-[#8a291c]">
              {fieldErrors.time}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="res-guests" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            <Users className="h-3.5 w-3.5 text-terracotta" />
            Number of Guests <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <select
            id="res-guests"
            name="guests"
            required
            value={guests}
            onChange={(e) => {
              setGuests(e.target.value);
              clearFieldError("guests");
            }}
            aria-invalid={Boolean(fieldErrors.guests)}
            aria-describedby="res-guests-hint"
            className="field-control"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
          <p id="res-guests-hint" className="mt-1.5 text-xs text-muted-ink">
            Planning a group larger than 12? Call or WhatsApp {CAFE_INFO.contact.phoneDisplay}.
          </p>
          {fieldErrors.guests && (
            <p className="mt-1 text-xs text-[#8a291c]">{fieldErrors.guests}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="res-notes" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Special Requests <span className="font-normal normal-case tracking-normal text-muted-ink">(Optional)</span>
          </label>
          <textarea
            id="res-notes"
            name="specialRequests"
            rows={3}
            maxLength={400}
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            placeholder="Window seat, bringing a pet, birthday dessert note, allergy info..."
            className="field-control resize-y"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 items-center justify-center bg-charcoal px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-plaster transition-colors hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Saving Request..." : "Confirm Reservation"}
        </button>

        <a
          href={buildWhatsAppUrl(
            `Hello The Melbourne Roastery, I would like to reserve a table for ${guests} guest(s) on ${date} at ${formatTime12Hour(time)}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 border border-concrete-dark px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-botanical hover:text-botanical"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Alternative
        </a>
      </div>
    </form>
  );
}
