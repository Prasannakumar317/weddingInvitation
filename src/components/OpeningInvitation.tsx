import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { getCoupleInitials } from '../utils/weddingHelpers';
import {
  FloralCorner,
  HangingGarland,
  MandalaWatermark,
} from './ornaments/RoyalOrnaments';
import { AmbientPetals, GoldenParticles } from './effects/AmbientEffects';

interface OpeningInvitationProps {
  onComplete: (withCelebration: boolean) => void;
}

export const OpeningInvitation: React.FC<OpeningInvitationProps> = ({
  onComplete,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReduced = useReducedMotion();

  const initials = getCoupleInitials(
    weddingConfig.couple.brideName,
    weddingConfig.couple.groomName,
    weddingConfig.couple.customInitials
  );

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(
      () => {
        onComplete(true);
      },
      prefersReduced ? 250 : 1150
    );
  };

  const handleSkip = () => {
    if (isOpening) return;
    onComplete(false);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? 0 : 1 }}
      transition={{ duration: prefersReduced ? 0.25 : 0.45, delay: isOpening ? 0.72 : 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-royal-gradient text-[#FFF8E7]"
      role="dialog"
      aria-modal="true"
      aria-label="Royal Wedding Invitation Opening"
    >
      {/* Left & Right Royal Palace Doors */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isOpening ? '-100%' : '0%' }}
        transition={{ duration: prefersReduced ? 0.25 : 1.05, ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#D4AF37]/70 bg-gradient-to-br from-[#650F29] via-[#4C0A1E] to-[#350B18] shadow-[inset_-24px_0_60px_rgba(0,0,0,0.45)]"
      >
        <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#D4AF37]/35" />
        <div className="pointer-events-none absolute inset-6 sm:inset-11 border border-[#D4AF37]/20" />
        <MandalaWatermark className="pointer-events-none absolute -right-40 top-1/2 h-80 w-80 -translate-y-1/2 text-[#D4AF37]/12" />
      </motion.div>

      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isOpening ? '100%' : '0%' }}
        transition={{ duration: prefersReduced ? 0.25 : 1.05, ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#D4AF37]/70 bg-gradient-to-bl from-[#650F29] via-[#4C0A1E] to-[#350B18] shadow-[inset_24px_0_60px_rgba(0,0,0,0.45)]"
      >
        <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#D4AF37]/35" />
        <div className="pointer-events-none absolute inset-6 sm:inset-11 border border-[#D4AF37]/20" />
        <MandalaWatermark className="pointer-events-none absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 text-[#D4AF37]/12" />
      </motion.div>

      {/* Hanging Top Garland */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-10 h-20 sm:h-24 opacity-90">
        <HangingGarland className="h-full w-full" />
      </div>

      {/* Animated Floral Corners */}
      <FloralCorner className="pointer-events-none absolute top-2 left-2 z-10 h-24 w-24 sm:h-36 sm:w-36 opacity-90" />
      <FloralCorner
        flipX
        className="pointer-events-none absolute top-2 right-2 z-10 h-24 w-24 sm:h-36 sm:w-36 opacity-90"
      />
      <FloralCorner
        flipY
        className="pointer-events-none absolute bottom-2 left-2 z-10 h-24 w-24 sm:h-36 sm:w-36 opacity-90"
      />
      <FloralCorner
        flipX
        flipY
        className="pointer-events-none absolute bottom-2 right-2 z-10 h-24 w-24 sm:h-36 sm:w-36 opacity-90"
      />

      {/* Ambient Floating Petals & Golden Particles */}
      <AmbientPetals className="z-10 opacity-75" />
      <GoldenParticles className="z-10" />

      {/* Center Wax Seal & Invitation Intro Card */}
      <motion.div
        animate={{
          opacity: isOpening ? 0 : 1,
          scale: isOpening ? 1.08 : 1,
        }}
        transition={{ duration: 0.45 }}
        className="relative z-20 mx-4 flex max-w-xl flex-col items-center rounded-t-[140px] rounded-b-3xl border border-[#D4AF37]/60 bg-[#350B18]/80 px-6 py-10 sm:px-12 sm:py-14 text-center shadow-royal backdrop-blur-md"
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-t-[130px] rounded-b-2xl border border-[#D4AF37]/30" />

        {/* Golden Wax Seal with Couple Initials */}
        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Wax seal — click to open invitation"
          className="group relative mb-6 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          <span className="absolute inset-0 rounded-full bg-[#D4AF37]/25 blur-xl transition group-hover:bg-[#D4AF37]/45" />
          <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-xl">
            <defs>
              <radialGradient id="waxGold" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFF0B8" />
                <stop offset="45%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#8A6310" />
              </radialGradient>
            </defs>
            {/* Organic scalloped wax edge */}
            <path
              d="M60 6 C72 4, 80 12, 91 16 C102 21, 108 32, 111 44 C116 56, 113 69, 108 81 C104 93, 94 104, 82 108 C70 114, 54 114, 42 109 C29 104, 17 95, 13 82 C7 70, 6 54, 11 42 C15 29, 25 18, 37 13 C46 9, 52 7, 60 6 Z"
              fill="url(#waxGold)"
              stroke="#FFF8E7"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <circle
              cx="60"
              cy="60"
              r="38"
              fill="none"
              stroke="#5E4108"
              strokeWidth="1.6"
              opacity="0.7"
            />
            <circle
              cx="60"
              cy="60"
              r="33"
              fill="none"
              stroke="#FFF8E7"
              strokeWidth="0.9"
              strokeDasharray="2 3"
              opacity="0.65"
            />
          </svg>
          <span className="absolute font-serif-royal text-xl sm:text-2xl font-bold tracking-wider text-[#350B18]">
            {initials.left}
            <span className="font-script-couple text-lg sm:text-xl mx-0.5">&amp;</span>
            {initials.right}
          </span>
        </motion.button>

        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#E8B4B8]">
          Together with our families
        </p>

        <h1 className="mt-4 font-script-couple text-4xl sm:text-6xl leading-tight text-gold-gradient drop-shadow">
          {weddingConfig.couple.brideName}{' '}
          <span className="text-3xl sm:text-4xl text-[#FFF8E7]">&amp;</span>{' '}
          {weddingConfig.couple.groomName}
        </h1>

        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#650F29]/50 px-4 py-1.5 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#FFF8E7]">
          <span>{weddingConfig.dates.weddingDate}</span>
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center gap-2.5 rounded-full border border-[#F5DA81] bg-gradient-to-r from-[#D4AF37] via-[#F2D675] to-[#D4AF37] px-8 py-3.5 text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-[#350B18] shadow-gold-glow transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF8E7]"
          >
            <Sparkles className="h-4 w-4" />
            <span>Open Invitation</span>
          </motion.button>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-1 text-xs tracking-widest uppercase text-[#E8B4B8]/80 underline decoration-[#D4AF37]/40 underline-offset-4 transition hover:text-[#FFF8E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            Skip Opening
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
