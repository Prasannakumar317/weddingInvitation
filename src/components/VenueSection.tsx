import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { isPlaceholderValue, resolveMapsUrl } from '../utils/weddingHelpers';
import { FloralCorner, RoyalDivider } from './ornaments/RoyalOrnaments';

export const VenueSection: React.FC = () => {
  const mapsHref = resolveMapsUrl(
    weddingConfig.venue.googleMapsLink,
    weddingConfig.venue.name,
    weddingConfig.venue.address
  );
  const hasEmbedMap = !isPlaceholderValue(weddingConfig.venue.googleMapsEmbedUrl);

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-ivory-parchment px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#650F29]">
            The Royal Setting
          </p>
          <h2 className="mt-3 font-serif-royal text-4xl sm:text-5xl font-semibold text-[#350B18]">
            Wedding Venue &amp; Directions
          </h2>
          <RoyalDivider className="mt-4" tone="burgundy" />
        </motion.div>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Venue Photo Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-7 overflow-hidden rounded-3xl border-2 border-[#D4AF37]/70 bg-[#350B18] shadow-royal"
          >
            <img
              src={weddingConfig.venue.image}
              alt={weddingConfig.venue.name}
              loading="lazy"
              className="h-full min-h-[280px] w-full object-cover transition duration-700 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#350B18]/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-[#FFF8E7]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F5DA81]">
                Celebration Destination
              </p>
              <h3 className="mt-1 font-serif-royal text-2xl sm:text-3xl font-semibold">
                {weddingConfig.venue.name}
              </h3>
            </div>
          </motion.div>

          {/* Venue Details & Map Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#D4AF37]/65 bg-[#FFFDF8] p-7 sm:p-9 shadow-royal lg:col-span-5"
          >
            <FloralCorner
              flipX
              className="pointer-events-none absolute top-0 right-0 h-24 w-24 opacity-60"
            />

            <div className="relative z-10 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#123F35]">
                  Venue Address
                </span>
                <h3 className="mt-1 font-serif-royal text-2xl font-semibold text-[#650F29]">
                  {weddingConfig.venue.name}
                </h3>
                <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-[#350B18]/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{weddingConfig.venue.address}</span>
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-[#D4AF37]/40 bg-[#FFF8E7] p-4">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#650F29]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#650F29]">
                      Wedding Ceremony
                    </p>
                    <p className="text-sm text-[#350B18]">
                      {weddingConfig.venue.timingsSummary.wedding}
                    </p>
                  </div>
                </div>
                <div className="h-px bg-[#D4AF37]/30" />
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#123F35]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#123F35]">
                      Grand Reception
                    </p>
                    <p className="text-sm text-[#350B18]">
                      {weddingConfig.venue.timingsSummary.reception}
                    </p>
                  </div>
                </div>
              </div>

              {hasEmbedMap && (
                <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/50">
                  <iframe
                    title={`Map to ${weddingConfig.venue.name}`}
                    src={weddingConfig.venue.googleMapsEmbedUrl}
                    className="h-48 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              )}
            </div>

            <div className="relative z-10 mt-7">
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#650F29] via-[#7E1535] to-[#650F29] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#FFF8E7] shadow-gold-glow transition hover:brightness-110"
              >
                <MapPin className="h-4 w-4 text-[#F5DA81]" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#F5DA81]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
