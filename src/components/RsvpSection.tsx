import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  Send,
  Users,
} from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { buildWhatsAppUrl, RsvpFormState } from '../utils/weddingHelpers';
import {
  FloralCorner,
  MandalaWatermark,
  RoyalDivider,
} from './ornaments/RoyalOrnaments';

interface FormErrors {
  guestName?: string;
  mobileNumber?: string;
  attending?: string;
  guestCount?: string;
  events?: string;
}

export const RsvpSection: React.FC = () => {
  const enabledEventNames = weddingConfig.events
    .filter((ev) => ev.enabled)
    .map((ev) => ev.name);

  const [form, setForm] = useState<RsvpFormState>({
    guestName: '',
    mobileNumber: '',
    attending: '',
    guestCount: 1,
    events: enabledEventNames,
    wishes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const coupleLabel = `${weddingConfig.couple.brideName} & ${weddingConfig.couple.groomName}`;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.guestName.trim() || form.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name.';
    }
    const digits = form.mobileNumber.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid mobile number (7–15 digits).';
    }
    if (!form.attending) {
      nextErrors.attending = 'Please confirm whether you will attend.';
    }
    if (form.attending === 'yes') {
      if (form.guestCount < 1 || form.guestCount > 20) {
        nextErrors.guestCount = 'Number of guests must be between 1 and 20.';
      }
      if (form.events.length === 0) {
        nextErrors.events = 'Please select at least one ceremony you plan to attend.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const toggleEvent = (eventName: string) => {
    setForm((prev) => {
      const exists = prev.events.includes(eventName);
      return {
        ...prev,
        events: exists
          ? prev.events.filter((item) => item !== eventName)
          : [...prev.events, eventName],
      };
    });
    setErrors((prev) => ({ ...prev, events: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleWhatsAppOpen = () => {
    if (!validate()) return;
    const { url } = buildWhatsAppUrl(
      weddingConfig.contact.whatsappNumber,
      form,
      coupleLabel
    );
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const whatsappPreview = buildWhatsAppUrl(
    weddingConfig.contact.whatsappNumber,
    form,
    coupleLabel
  );

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-ivory-parchment px-4 py-20 sm:px-6 lg:px-8"
    >
      <MandalaWatermark className="pointer-events-none absolute -bottom-28 -right-28 h-96 w-96 text-[#D4AF37]/12" />

      <div className="relative mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#650F29]">
            Kindly Respond
          </p>
          <h2 className="mt-3 font-serif-royal text-4xl sm:text-5xl font-semibold text-[#350B18]">
            Will You Join Us?
          </h2>
          <RoyalDivider className="mt-4" tone="burgundy" />
          <p className="mt-4 text-sm sm:text-base text-[#350B18]/80">
            {weddingConfig.contact.rsvpDeadlineNote}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative mt-10 overflow-hidden rounded-3xl border-2 border-[#D4AF37]/75 bg-[#FFFDF8] p-6 sm:p-10 shadow-royal"
        >
          <FloralCorner className="pointer-events-none absolute top-0 left-0 h-20 w-20 opacity-55" />
          <FloralCorner
            flipX
            className="pointer-events-none absolute top-0 right-0 h-20 w-20 opacity-55"
          />

          {submitted ? (
            <div className="relative z-10 py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#123F35]/12 text-[#123F35]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-4 font-serif-royal text-3xl font-semibold text-[#650F29]">
                Thank You, {form.guestName}!
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-[#350B18]/85">
                {form.attending === 'yes'
                  ? `We are overjoyed that you (${form.guestCount} ${
                      form.guestCount === 1 ? 'guest' : 'guests'
                    }) will celebrate with us!`
                  : 'We will miss having you there in person, and deeply appreciate your warm wishes.'}
              </p>

              <p className="mx-auto mt-3 max-w-md rounded-xl border border-[#D4AF37]/40 bg-[#FFF8E7] px-4 py-2.5 text-xs text-[#350B18]/75">
                Note: This invitation prepares your RSVP directly for WhatsApp delivery
                and does not store submissions in an online database.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={whatsappPreview.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#123F35] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#FFF8E7] shadow-md transition hover:bg-[#0B2A23]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send RSVP via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-[#650F29]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#650F29] transition hover:bg-[#650F29]/5"
                >
                  Edit Response
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative z-10 space-y-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Guest Name */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#650F29]"
                  >
                    Guest Name <span className="text-[#9C1D42]">*</span>
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={form.guestName}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, guestName: e.target.value }));
                      setErrors((p) => ({ ...p, guestName: undefined }));
                    }}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/60 bg-white px-4 py-3 text-sm text-[#350B18] placeholder:text-[#350B18]/40 focus:border-[#650F29] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40"
                  />
                  {errors.guestName && (
                    <p className="mt-1.5 text-xs text-[#9C1D42]">
                      {errors.guestName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="rsvp-mobile"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#650F29]"
                  >
                    Mobile Number <span className="text-[#9C1D42]">*</span>
                  </label>
                  <input
                    id="rsvp-mobile"
                    type="tel"
                    required
                    value={form.mobileNumber}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, mobileNumber: e.target.value }));
                      setErrors((p) => ({ ...p, mobileNumber: undefined }));
                    }}
                    placeholder="+91 98765 43210"
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/60 bg-white px-4 py-3 text-sm text-[#350B18] placeholder:text-[#350B18]/40 focus:border-[#650F29] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40"
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1.5 text-xs text-[#9C1D42]">
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>
              </div>

              {/* Attendance Confirmation */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#650F29]">
                  Attendance Confirmation <span className="text-[#9C1D42]">*</span>
                </span>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      value: 'yes' as const,
                      title: 'Joyfully Accepts',
                      sub: 'Wouldn’t miss it for the world',
                    },
                    {
                      value: 'no' as const,
                      title: 'Regretfully Declines',
                      sub: 'Sending love & blessings from afar',
                    },
                  ].map((option) => {
                    const selected = form.attending === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setForm((p) => ({ ...p, attending: option.value }));
                          setErrors((p) => ({ ...p, attending: undefined }));
                        }}
                        className={`rounded-2xl border p-4 text-left transition ${
                          selected
                            ? 'border-[#650F29] bg-[#650F29]/8 ring-2 ring-[#D4AF37]/50'
                            : 'border-[#D4AF37]/50 bg-white hover:border-[#650F29]/50'
                        }`}
                      >
                        <p className="font-serif-royal text-lg font-semibold text-[#350B18]">
                          {option.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#350B18]/70">
                          {option.sub}
                        </p>
                      </button>
                    );
                  })}
                </div>
                {errors.attending && (
                  <p className="mt-1.5 text-xs text-[#9C1D42]">
                    {errors.attending}
                  </p>
                )}
              </div>

              {/* Number of Guests & Events (shown unless explicitly declined) */}
              {form.attending !== 'no' && (
                <>
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#650F29]"
                    >
                      Number of Guests
                    </label>
                    <div className="mt-2 inline-flex items-center gap-3 rounded-xl border border-[#D4AF37]/60 bg-white px-3 py-2">
                      <Users className="h-4 w-4 text-[#D4AF37]" />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((p) => ({
                            ...p,
                            guestCount: Math.max(1, p.guestCount - 1),
                          }))
                        }
                        aria-label="Decrease guests"
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF8E7] font-semibold text-[#650F29] hover:bg-[#E8B4B8]/30"
                      >
                        -
                      </button>
                      <input
                        id="rsvp-guests"
                        type="number"
                        min={1}
                        max={20}
                        value={form.guestCount}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            guestCount: Math.max(
                              1,
                              Math.min(20, Number(e.target.value) || 1)
                            ),
                          }))
                        }
                        className="w-12 text-center text-sm font-semibold text-[#350B18] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((p) => ({
                            ...p,
                            guestCount: Math.min(20, p.guestCount + 1),
                          }))
                        }
                        aria-label="Increase guests"
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF8E7] font-semibold text-[#650F29] hover:bg-[#E8B4B8]/30"
                      >
                        +
                      </button>
                    </div>
                    {errors.guestCount && (
                      <p className="mt-1.5 text-xs text-[#9C1D42]">
                        {errors.guestCount}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#650F29]">
                      Events Attending
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {enabledEventNames.map((eventName) => {
                        const checked = form.events.includes(eventName);
                        return (
                          <button
                            key={eventName}
                            type="button"
                            onClick={() => toggleEvent(eventName)}
                            aria-pressed={checked}
                            className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                              checked
                                ? 'border-[#650F29] bg-[#650F29] text-[#FFF8E7]'
                                : 'border-[#D4AF37]/60 bg-white text-[#350B18]/80 hover:border-[#650F29]/50'
                            }`}
                          >
                            {checked ? '✓ ' : ''}
                            {eventName}
                          </button>
                        );
                      })}
                    </div>
                    {errors.events && (
                      <p className="mt-1.5 text-xs text-[#9C1D42]">
                        {errors.events}
                      </p>
                    )}
                  </div>
                </>
              )}

              {/* Personal Wishes */}
              <div>
                <label
                  htmlFor="rsvp-wishes"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#650F29]"
                >
                  Personal Wishes for the Couple
                </label>
                <textarea
                  id="rsvp-wishes"
                  rows={3}
                  value={form.wishes}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, wishes: e.target.value }))
                  }
                  placeholder="Share a heartfelt blessing, note, or dietary request..."
                  className="mt-2 w-full rounded-xl border border-[#D4AF37]/60 bg-white px-4 py-3 text-sm text-[#350B18] placeholder:text-[#350B18]/40 focus:border-[#650F29] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#650F29] via-[#7E1535] to-[#650F29] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#FFF8E7] shadow-gold-glow transition hover:brightness-110"
                >
                  <Send className="h-4 w-4 text-[#F5DA81]" />
                  <span>Confirm RSVP</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppOpen}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#123F35] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#FFF8E7] shadow-md transition hover:bg-[#0B2A23]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F5DA81]" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
