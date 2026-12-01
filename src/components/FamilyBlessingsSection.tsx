import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import {
  FloralCorner,
  MandalaWatermark,
  RoyalDivider,
} from './ornaments/RoyalOrnaments';

export const FamilyBlessingsSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#350B18] via-[#4D0D20] to-[#650F29] px-4 py-20 sm:px-6 lg:px-8 text-[#FFF8E7]">
      <MandalaWatermark className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 text-[#D4AF37]/10" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#D4AF37]/60 bg-[#350B18]/70 px-6 py-12 sm:px-14 sm:py-16 text-center shadow-royal backdrop-blur-sm"
      >
        <FloralCorner className="pointer-events-none absolute top-1 left-1 h-24 w-24 sm:h-28 sm:w-28 opacity-85" />
        <FloralCorner
          flipX
          className="pointer-events-none absolute top-1 right-1 h-24 w-24 sm:h-28 sm:w-28 opacity-85"
        />
        <FloralCorner
          flipY
          className="pointer-events-none absolute bottom-1 left-1 h-24 w-24 sm:h-28 sm:w-28 opacity-85"
        />
        <FloralCorner
          flipX
          flipY
          className="pointer-events-none absolute bottom-1 right-1 h-24 w-24 sm:h-28 sm:w-28 opacity-85"
        />

        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E8B4B8]">
            With Warmth &amp; Gratitude
          </p>
          <h2 className="mt-3 font-serif-royal text-3xl sm:text-5xl font-semibold text-gold-gradient">
            {weddingConfig.familyBlessings.heading}
          </h2>
          <RoyalDivider className="mt-4" tone="gold" />

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#650F29]/45 px-5 py-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F5DA81]">
                {weddingConfig.familyBlessings.brideFamilyTitle}
              </p>
              <p className="mt-2 font-serif-royal text-xl sm:text-2xl text-[#FFF8E7]">
                {weddingConfig.couple.brideParents}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#650F29]/45 px-5 py-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F5DA81]">
                {weddingConfig.familyBlessings.groomFamilyTitle}
              </p>
              <p className="mt-2 font-serif-royal text-xl sm:text-2xl text-[#FFF8E7]">
                {weddingConfig.couple.groomParents}
              </p>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-sm sm:text-base leading-relaxed text-[#FFF8E7]/88">
            {weddingConfig.familyBlessings.message}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
