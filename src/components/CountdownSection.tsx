import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { computeKolkataCountdown } from '../utils/weddingHelpers';
import { MandalaWatermark, RoyalDivider } from './ornaments/RoyalOrnaments';

export const CountdownSection: React.FC = () => {
  // Stable preview target (45 days from initial load) when ISO placeholder is not yet configured
  const previewTargetMs = useMemo(
    () => Date.now() + 45 * 24 * 60 * 60 * 1000 + 6 * 3600 * 1000,
    []
  );

  const [countdown, setCountdown] = useState(() =>
    computeKolkataCountdown(weddingConfig.dates.weddingDateTimeISO, previewTargetMs)
  );

  useEffect(() => {
    const tick = () => {
      setCountdown(
        computeKolkataCountdown(
          weddingConfig.dates.weddingDateTimeISO,
          previewTargetMs
        )
      );
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [previewTargetMs]);

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <section
      aria-label="Live Wedding Countdown"
      className="relative overflow-hidden bg-gradient-to-b from-[#650F29] via-[#4D0B20] to-[#350B18] px-4 py-16 sm:py-20 text-[#FFF8E7]"
    >
      <MandalaWatermark className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 text-[#D4AF37]/8" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#E8B4B8]">
          Counting Every Sacred Moment
        </p>
        <h2 className="mt-3 font-serif-royal text-3xl sm:text-5xl font-semibold text-gold-gradient">
          Until We Say &ldquo;Forever&rdquo;
        </h2>
        <RoyalDivider className="mt-4" tone="gold" />

        {countdown.isStarted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-10 max-w-2xl rounded-3xl border-2 border-[#D4AF37]/80 bg-[#350B18]/80 px-6 py-10 shadow-gold-glow"
          >
            <Sparkles className="mx-auto h-8 w-8 text-[#F5DA81]" />
            <p className="mt-3 font-script-couple text-4xl sm:text-6xl text-gold-gradient">
              Our Forever Begins Today
            </p>
          </motion.div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              {units.map((unit) => (
                <motion.div
                  key={unit.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55 }}
                  className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/65 bg-[#350B18]/75 px-4 py-6 sm:py-8 shadow-royal backdrop-blur-sm"
                >
                  <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#D4AF37]/25" />
                  <span className="block font-serif-royal text-4xl sm:text-6xl font-bold tracking-tight text-gold-gradient tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="mt-2 block text-[11px] sm:text-xs font-medium uppercase tracking-[0.25em] text-[#E8B4B8]">
                    {unit.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 text-xs tracking-wider text-[#E8B4B8]/80">
              {weddingConfig.dates.weddingDate} • {weddingConfig.dates.weddingTime} (IST •{' '}
              {weddingConfig.dates.timezone})
              {countdown.isPreview &&
                ' — Preview timer active until weddingDateTimeISO is set'}
            </p>
          </>
        )}
      </div>
    </section>
  );
};
