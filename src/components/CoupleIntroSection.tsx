import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import {
  FloralCorner,
  MandalaWatermark,
  PalaceArchFrame,
  RoyalDivider,
} from './ornaments/RoyalOrnaments';

export const CoupleIntroSection: React.FC = () => {
  const profiles = [
    {
      role: 'The Bride',
      name: weddingConfig.couple.brideName,
      intro: weddingConfig.couple.brideIntro,
      parentsLabel: "Daughter of",
      parents: weddingConfig.couple.brideParents,
      photo: weddingConfig.media.bridePhoto,
      delay: 0.05,
    },
    {
      role: 'The Groom',
      name: weddingConfig.couple.groomName,
      intro: weddingConfig.couple.groomIntro,
      parentsLabel: "Son of",
      parents: weddingConfig.couple.groomParents,
      photo: weddingConfig.media.groomPhoto,
      delay: 0.2,
    },
  ];

  return (
    <section
      id="couple-intro"
      className="relative overflow-hidden bg-ivory-parchment px-4 py-20 sm:px-6 lg:px-8"
    >
      <MandalaWatermark className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 text-[#650F29]/6" />
      <MandalaWatermark className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 text-[#D4AF37]/10" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#650F29]">
            A Match Made in Grace
          </p>
          <h2 className="mt-3 font-serif-royal text-4xl sm:text-5xl font-semibold text-[#350B18]">
            Meet the Bride &amp; Groom
          </h2>
          <RoyalDivider className="mt-4" tone="burgundy" />
        </motion.div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-11 lg:gap-6">
          {/* Bride Card */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: profiles[0].delay }}
            className="lg:col-span-5 flex flex-col items-center text-center"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[330px]">
              <FloralCorner className="pointer-events-none -top-3 -left-3 absolute z-20 h-20 w-20" />
              <FloralCorner
                flipX
                className="pointer-events-none -top-3 -right-3 absolute z-20 h-20 w-20"
              />
              <PalaceArchFrame>
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={profiles[0].photo}
                    alt={profiles[0].name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              </PalaceArchFrame>
            </div>

            <span className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#123F35]">
              {profiles[0].role}
            </span>
            <h3 className="mt-2 font-script-couple text-4xl sm:text-5xl text-[#650F29]">
              {profiles[0].name}
            </h3>
            {profiles[0].parents && (
              <p className="mt-2 text-xs sm:text-sm font-medium text-[#350B18]/75">
                {profiles[0].parentsLabel}{' '}
                <span className="text-[#650F29] font-semibold">
                  {profiles[0].parents}
                </span>
              </p>
            )}
            <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#350B18]/85">
              {profiles[0].intro}
            </p>
          </motion.article>

          {/* Center Decorative Heart Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 flex flex-col items-center justify-center gap-3"
            aria-hidden="true"
          >
            <span className="hidden lg:block h-16 w-px bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent" />
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37] bg-[#650F29] text-[#F5DA81] shadow-gold-glow animate-float-gentle">
              <Heart className="h-6 w-6 fill-[#E8B4B8] text-[#E8B4B8]" />
            </div>
            <span className="hidden lg:block h-16 w-px bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent" />
          </motion.div>

          {/* Groom Card */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: profiles[1].delay }}
            className="lg:col-span-5 flex flex-col items-center text-center"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[330px]">
              <FloralCorner className="pointer-events-none -top-3 -left-3 absolute z-20 h-20 w-20" />
              <FloralCorner
                flipX
                className="pointer-events-none -top-3 -right-3 absolute z-20 h-20 w-20"
              />
              <PalaceArchFrame>
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={profiles[1].photo}
                    alt={profiles[1].name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              </PalaceArchFrame>
            </div>

            <span className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#123F35]">
              {profiles[1].role}
            </span>
            <h3 className="mt-2 font-script-couple text-4xl sm:text-5xl text-[#650F29]">
              {profiles[1].name}
            </h3>
            {profiles[1].parents && (
              <p className="mt-2 text-xs sm:text-sm font-medium text-[#350B18]/75">
                {profiles[1].parentsLabel}{' '}
                <span className="text-[#650F29] font-semibold">
                  {profiles[1].parents}
                </span>
              </p>
            )}
            <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#350B18]/85">
              {profiles[1].intro}
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
