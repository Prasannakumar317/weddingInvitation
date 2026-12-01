import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Flame, Gem, HeartHandshake, Sparkles } from 'lucide-react';
import { LoveStoryMilestone, weddingConfig } from '../config/weddingConfig';
import { MandalaWatermark, RoyalDivider } from './ornaments/RoyalOrnaments';

function renderMotifIcon(motif: LoveStoryMilestone['motif']) {
  switch (motif) {
    case 'spark':
      return <Sparkles className="h-5 w-5 text-[#F5DA81]" />;
    case 'friendship':
      return <HeartHandshake className="h-5 w-5 text-[#F5DA81]" />;
    case 'ring':
      return <Gem className="h-5 w-5 text-[#F5DA81]" />;
    case 'lotus':
      return <Crown className="h-5 w-5 text-[#F5DA81]" />;
    case 'mandap':
      return <Flame className="h-5 w-5 text-[#F5DA81]" />;
  }
}

export const LoveStorySection: React.FC = () => {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-royal-gradient px-4 py-20 sm:px-6 lg:px-8 text-[#FFF8E7]"
    >
      <MandalaWatermark className="pointer-events-none absolute top-16 -right-32 h-96 w-96 text-[#D4AF37]/8" />
      <MandalaWatermark className="pointer-events-none bottom-16 -left-32 absolute h-96 w-96 text-[#E8B4B8]/6" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#E8B4B8]">
            Written in the Stars
          </p>
          <h2 className="mt-3 font-serif-royal text-4xl sm:text-5xl font-semibold text-gold-gradient">
            Our Love Story
          </h2>
          <RoyalDivider className="mt-4" tone="gold" />
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#FFF8E7]/80">
            Every chapter of our journey brought us closer to this sacred celebration.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical Spine */}
          <div
            className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-[#D4AF37]/70 to-transparent md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12 md:space-y-16">
            {weddingConfig.loveStory.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.08 }}
                  className="relative grid items-center gap-6 pl-14 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Center Node Emblem */}
                  <div
                    className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#350B18] shadow-gold-glow md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    {renderMotifIcon(milestone.motif)}
                  </div>

                  {/* Image Side */}
                  <div
                    className={`${
                      isEven ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'
                    }`}
                  >
                    <div className="group overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#350B18]/60 p-2 shadow-royal">
                      <div className="overflow-hidden rounded-xl aspect-[4/3]">
                        <img
                          src={milestone.image}
                          alt={milestone.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Narrative Side */}
                  <div
                    className={`${
                      isEven
                        ? 'md:order-2 md:pl-8 md:text-left'
                        : 'md:order-1 md:pr-8 md:text-right'
                    }`}
                  >
                    <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#350B18]/55 p-6 sm:p-7 backdrop-blur-sm">
                      <div
                        className={`flex flex-wrap items-center gap-2.5 ${
                          isEven ? 'md:justify-start' : 'md:justify-end'
                        }`}
                      >
                        <span className="rounded-full bg-[#D4AF37]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5DA81]">
                          {milestone.era}
                        </span>
                        <span className="text-xs tracking-wider text-[#E8B4B8]">
                          {milestone.dateLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif-royal text-2xl sm:text-3xl font-semibold text-[#FFF8E7]">
                        {milestone.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#FFF8E7]/82">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
