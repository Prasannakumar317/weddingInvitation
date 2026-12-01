import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { resolveMapsUrl } from '../utils/weddingHelpers';
import {
  FloralCorner,
  HangingGarland,
  MandalaWatermark,
  PalaceArchFrame,
  RoyalDivider,
} from './ornaments/RoyalOrnaments';
import { GoldenParticles } from './effects/AmbientEffects';

export const HeroSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const bgParallax = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : 70]);

  const mapsHref = resolveMapsUrl(
    weddingConfig.venue.googleMapsLink,
    weddingConfig.venue.name,
    weddingConfig.venue.address
  );

  const scrollToSchedule = () => {
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-64px)] items-center justify-center overflow-hidden bg-royal-gradient px-4 py-14 sm:py-20 text-[#FFF8E7]"
    >
      {/* Subtle Parallax Mandala Backdrop */}
      <motion.div
        style={{ y: bgParallax }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <MandalaWatermark className="h-[720px] w-[720px] text-[#D4AF37]/10 animate-spin-slow" />
      </motion.div>

      {/* Top Hanging Garland */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-16 sm:h-20 opacity-85">
        <HangingGarland className="h-full w-full" />
      </div>

      <GoldenParticles />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Floral Arch Couple Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:col-span-5"
        >
          <FloralCorner className="pointer-events-none -top-4 -left-4 absolute z-20 h-24 w-24 sm:h-28 sm:w-28" />
          <FloralCorner
            flipX
            className="pointer-events-none -top-4 -right-4 absolute z-20 h-24 w-24 sm:h-28 sm:w-28"
          />
          <PalaceArchFrame archColor="#D4AF37">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <img
                src={weddingConfig.media.heroPhoto}
                alt={`${weddingConfig.couple.brideName} and ${weddingConfig.couple.groomName}`}
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#350B18]/70 via-transparent to-[#350B18]/15" />
            </div>
          </PalaceArchFrame>
        </motion.div>

        {/* Hero Typography & CTAs — Names as main visual attraction */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.36em] text-[#E8B4B8]">
            The Wedding Of
          </p>

          <h1 className="mt-4 font-script-couple text-5xl sm:text-7xl xl:text-8xl leading-[1.12] text-gold-gradient drop-shadow-sm">
            {weddingConfig.couple.brideName}
            <span className="mx-3 inline-block font-serif-royal text-3xl sm:text-5xl text-[#FFF8E7] align-middle">
              &amp;
            </span>
            {weddingConfig.couple.groomName}
          </h1>

          <RoyalDivider className="my-6 lg:justify-start" tone="gold" />

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5 text-sm sm:text-base text-[#FFF8E7]/95">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#350B18]/55 px-4 py-2">
              <Calendar className="h-4 w-4 text-[#D4AF37]" />
              <span>{weddingConfig.dates.weddingDate}</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#350B18]/55 px-4 py-2">
              <MapPin className="h-4 w-4 text-[#D4AF37]" />
              <span>{weddingConfig.venue.name}</span>
            </span>
          </div>

          <blockquote className="mt-6 max-w-xl mx-auto lg:mx-0 font-serif-royal text-lg sm:text-xl italic leading-relaxed text-[#FFF8E7]/85">
            {weddingConfig.couple.quote}
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              type="button"
              onClick={scrollToSchedule}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5DA81] bg-gradient-to-r from-[#D4AF37] via-[#F2D675] to-[#D4AF37] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#350B18] shadow-gold-glow transition hover:scale-[1.02] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF8E7]"
            >
              <Calendar className="h-4 w-4" />
              <span>View Wedding Schedule</span>
            </button>

            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/75 bg-[#350B18]/50 px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#FFF8E7] transition hover:bg-[#650F29] hover:border-[#F5DA81] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <MapPin className="h-4 w-4 text-[#D4AF37]" />
              <span>Get Directions</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#couple-intro"
        onClick={(e) => {
          e.preventDefault();
          document
            .getElementById('couple-intro')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
        animate={prefersReduced ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll down to couple introduction"
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.25em] text-[#E8B4B8]/90 hover:text-[#F5DA81]"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 text-[#D4AF37]" />
      </motion.a>
    </section>
  );
};
