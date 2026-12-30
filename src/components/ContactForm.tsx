"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Please review your message details and try again.");
        return;
      }
      setSent(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError("Could not reach the server. Please call +91 97487 70363 directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="border border-botanical/40 bg-linen p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-botanical" />
          <div>
            <h3 className="font-display text-2xl text-espresso-ink">Message saved</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-ink">
              Thank you for writing to The Melbourne Roastery. Your note has been logged for our
              team at AK-30, Sector 2. For urgent seating inquiries, please call or WhatsApp{" "}
              <a href="tel:+919748770363" className="underline">
                +91 97487 70363
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-5 border border-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:bg-plaster-deep"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-concrete-light bg-linen p-6 sm:p-9">
      <h2 className="font-display text-2xl font-medium text-espresso-ink sm:text-3xl">
        Write to Us
      </h2>
      <p className="mt-2 text-sm text-muted-ink">
        Questions about group gatherings, pet-friendly seating, dietary notes, or events? Send us
        a note below.
      </p>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 border border-[#a13426]/40 bg-[#fdf5f3] p-3.5 text-sm text-[#8a291c]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Name <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <input
            id="c-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field-control"
          />
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Email <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <input
            id="c-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field-control"
          />
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Phone (Optional)
          </label>
          <input
            id="c-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="field-control"
          />
        </div>
        <div>
          <label htmlFor="c-subject" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Subject <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <select
            id="c-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="field-control"
          >
            <option>General Inquiry</option>
            <option>Group Table / Celebration</option>
            <option>Bakery &amp; Custom Cakes</option>
            <option>Coffee Beans &amp; Roastery</option>
            <option>Press &amp; Collaborations</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
            Message <span aria-hidden="true" className="text-terracotta">*</span>
          </label>
          <textarea
            id="c-message"
            rows={4}
            required
            minLength={10}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us how we can help..."
            className="field-control resize-y"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 min-h-12 bg-charcoal px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-plaster transition-colors hover:bg-terracotta disabled:opacity-60"
      >
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
