import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  MapPin,
  Shirt,
} from 'lucide-react';
import { weddingConfig, WeddingEvent } from '../config/weddingConfig';
import { downloadEventIcs, resolveMapsUrl } from '../utils/weddingHelpers';
import { RoyalDivider } from './ornaments/RoyalOrnaments';

export const EventsSection: React.FC = () => {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const enabledEvents = weddingConfig.events.filter((ev) => ev.enabled);

  const coupleLabel = `${weddingConfig.couple.brideName} & ${weddingConfig.couple.groomName}`;

  const handleDownloadCalendar = (event: WeddingEvent) => {
    downloadEventIcs(event, coupleLabel);
    setDownloadedId(event.id);
    window.setTimeout(() => {
      setDownloadedId((prev) => (prev === event.id ? null : prev));
    }, 2400);
  };

  return (
    <section
      id="events"
      className="relative bg-ivory-parchment px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#650F29]">
            Royal Festivities &amp; Rituals
          </p>
          <h2 className="mt-3 font-serif-royal text-4xl sm:text-5xl font-semibold text-[#350B18]">
            Wedding Events &amp; Schedule
          </h2>
          <RoyalDivider className="mt-4" tone="burgundy" />
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#350B18]/80">
            Each celebration carries its own palette, melody, and cherished tradition.
            Save your favorite ceremonies straight to your calendar.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {enabledEvents.map((event, index) => {
            const mapsHref = resolveMapsUrl(
              event.mapsUrl,
              event.venue,
              event.address
            );
            const justSaved = downloadedId === event.id;

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: (index % 3) * 0.08 }}
                className={`group flex flex-col overflow-hidden rounded-3xl border-2 bg-gradient-to-b ${event.theme.cardGradient} ${event.theme.borderGlow} shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-royal`}
              >
                {/* Event Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <span
                    className="absolute top-3.5 left-3.5 rounded-full border border-white/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFF8E7] backdrop-blur-md"
                    style={{ backgroundColor: `${event.theme.accentColor}CC` }}
                  >
                    {event.subtitle}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#350B18]">
                    {event.name}
                  </h3>

                  <div className="mt-4 space-y-2 text-xs sm:text-sm text-[#350B18]/85">
                    <div className="flex items-center gap-2.5">
                      <Calendar
                        className="h-4 w-4 shrink-0"
                        style={{ color: event.theme.accentColor }}
                      />
                      <span className="font-medium">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock
                        className="h-4 w-4 shrink-0"
                        style={{ color: event.theme.accentColor }}
                      />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: event.theme.accentColor }}
                      />
                      <span>{event.venue}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#350B18]/80">
                    {event.description}
                  </p>

                  {event.dressCode && (
                    <div
                      className={`mt-4 inline-flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-xs ${event.theme.badgeBg} ${event.theme.badgeText}`}
                    >
                      <Shirt className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>Dress Code:</strong> {event.dressCode}
                      </span>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-auto pt-6 flex flex-wrap gap-2.5">
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#350B18]/20 bg-white/80 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#350B18] transition hover:border-[#350B18]/45 hover:bg-white"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Get Directions</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleDownloadCalendar(event)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${event.theme.buttonBg} ${event.theme.buttonText}`}
                    >
                      {justSaved ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Saved .ics</span>
                        </>
                      ) : (
                        <>
                          <CalendarPlus className="h-3.5 w-3.5" />
                          <span>Add to Calendar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
