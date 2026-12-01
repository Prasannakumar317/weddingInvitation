import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { getCoupleInitials } from '../utils/weddingHelpers';
import {
  FloralCorner,
  MandalaWatermark,
  MonogramCrest,
  RoyalDivider,
} from './ornaments/RoyalOrnaments';

export const InvitationCardSection: React.FC = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  const initials = getCoupleInitials(
    weddingConfig.couple.brideName,
    weddingConfig.couple.groomName,
    weddingConfig.couple.customInitials
  );

  return (
    <section
      id="wedding-details"
      className="relative overflow-hidden bg-ivory-parchment px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#650F29]">
            Royal Keepsake Patrika
          </p>
          <h2 className="mt-3 font-serif-royal text-4xl sm:text-5xl font-semibold text-[#350B18]">
            The Wedding Invitation
          </h2>
          <RoyalDivider className="mt-4" tone="burgundy" />
        </motion.div>

        {/* Traditional Ivory & Gold Invitation Card */}
        <div className="relative mx-auto overflow-hidden rounded-3xl border-2 border-[#D4AF37]/80 bg-[#FFF8E7] p-6 sm:p-12 shadow-royal">
          {/* Inner double ornamental border */}
          <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-[#D4AF37]/50" />
          <div className="pointer-events-none absolute inset-5 sm:inset-6 rounded-xl border border-[#650F29]/15" />

          {/* Mandala Watermark */}
          <MandalaWatermark className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 text-[#D4AF37]/12" />

          {/* Corner Floral Artwork */}
          <FloralCorner className="pointer-events-none absolute top-2 left-2 h-24 w-24 sm:h-32 sm:w-32 opacity-85" />
          <FloralCorner
            flipX
            className="pointer-events-none absolute top-2 right-2 h-24 w-24 sm:h-32 sm:w-32 opacity-85"
          />
          <FloralCorner
            flipY
            className="pointer-events-none absolute bottom-2 left-2 h-24 w-24 sm:h-32 sm:w-32 opacity-85"
          />
          <FloralCorner
            flipX
            flipY
            className="pointer-events-none absolute bottom-2 right-2 h-24 w-24 sm:h-32 sm:w-32 opacity-85"
          />

          <div className="relative z-10 py-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#123F35]">
              {weddingConfig.invitationCard.sacredInvocation}
            </p>

            <div className="mt-5 flex justify-center">
              <MonogramCrest
                left={initials.left}
                right={initials.right}
                size="md"
              />
            </div>

            <AnimatePresence mode="wait">
              {!isRevealed ? (
                <motion.div
                  key="sealed-cover"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scaleY: 0.85, transformOrigin: 'top' }}
                  transition={{ duration: 0.45 }}
                  className="mx-auto mt-6 max-w-lg py-6"
                >
                  <h3 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#650F29]">
                    Cordial Invitation to Celebrate Our Union
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#350B18]/80">
                    Unfold our traditional invitation card to view the auspicious
                    Muhurtham, venue details, and family blessing.
                  </p>
                  <motion.button
                    type="button"
                    onClick={() => setIsRevealed(true)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#650F29] via-[#7E1535] to-[#650F29] px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFF8E7] shadow-gold-glow transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#650F29]"
                  >
                    <Sparkles className="h-4 w-4 text-[#F5DA81]" />
                    <span>Reveal Wedding Details</span>
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  key="unfolded-details"
                  initial={{ opacity: 0, scaleY: 0.82, y: -10 }}
                  animate={{ opacity: 1, scaleY: 1, y: 0 }}
                  exit={{ opacity: 0, scaleY: 0.82 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="mx-auto mt-6 max-w-2xl"
                >
                  <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[#350B18]/85 italic font-serif-royal text-lg">
                    {weddingConfig.invitationCard.familyMessage}
                  </p>

                  <h3 className="mt-6 font-script-couple text-4xl sm:text-6xl text-[#650F29]">
                    {weddingConfig.couple.brideName}{' '}
                    <span className="font-serif-royal text-2xl sm:text-4xl text-[#D4AF37]">
                      &amp;
                    </span>{' '}
                    {weddingConfig.couple.groomName}
                  </h3>

                  <RoyalDivider className="my-6" tone="burgundy" />

                  {/* Structured Ceremony Details Grid */}
                  <div className="grid gap-4 text-left sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#D4AF37]/50 bg-[#FFFDF7]/90 p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#650F29]">
                        <Calendar className="h-4 w-4 text-[#D4AF37]" />
                        <span>Wedding Date</span>
                      </div>
                      <p className="mt-2 font-serif-royal text-xl font-semibold text-[#350B18]">
                        {weddingConfig.dates.weddingDate}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#D4AF37]/50 bg-[#FFFDF7]/90 p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#650F29]">
                        <Clock className="h-4 w-4 text-[#D4AF37]" />
                        <span>Auspicious Muhurtham</span>
                      </div>
                      <p className="mt-2 font-serif-royal text-xl font-semibold text-[#350B18]">
                        {weddingConfig.dates.weddingTime}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#D4AF37]/50 bg-[#FFFDF7]/90 p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#650F29]">
                        <MapPin className="h-4 w-4 text-[#D4AF37]" />
                        <span>Marriage Venue</span>
                      </div>
                      <p className="mt-2 font-serif-royal text-xl font-semibold text-[#350B18]">
                        {weddingConfig.venue.name}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#350B18]/75">
                        {weddingConfig.venue.address}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#D4AF37]/50 bg-[#FFFDF7]/90 p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#123F35]">
                        <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                        <span>Reception Celebration</span>
                      </div>
                      <p className="mt-2 font-serif-royal text-xl font-semibold text-[#350B18]">
                        {weddingConfig.dates.receptionDate}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#350B18]/75">
                        {weddingConfig.dates.receptionTime} • {weddingConfig.venue.name}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                    <a
                      href="#rsvp"
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById('rsvp')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="rounded-full bg-[#650F29] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF8E7] transition hover:bg-[#350B18]"
                    >
                      Confirm Your Presence
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsRevealed(false)}
                      className="text-xs font-medium uppercase tracking-[0.16em] text-[#650F29]/80 underline underline-offset-4 hover:text-[#650F29]"
                    >
                      Fold Card
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
