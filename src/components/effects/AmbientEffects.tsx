import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Particle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
}

const GOLDEN_PARTICLES: Particle[] = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.7 + 3) % 96}%`,
  size: 3 + (i % 4),
  duration: 7 + (i % 5) * 1.4,
  delay: (i % 6) * 0.9,
  drift: ((i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 6)),
}));

const AMBIENT_PETALS: Particle[] = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${(i * 12.3 + 5) % 94}%`,
  size: 12 + (i % 3) * 3,
  duration: 13 + (i % 4) * 2,
  delay: i * 1.5,
  drift: (i % 2 === 0 ? 1 : -1) * 36,
}));

export const GoldenParticles: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {GOLDEN_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute bottom-[-12px] rounded-full bg-[#F5DA81]"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 10px 2px rgba(212, 175, 55, 0.55)',
          }}
          animate={{
            y: ['0vh', '-95vh'],
            x: [0, p.drift, -p.drift * 0.4, 0],
            opacity: [0, 0.85, 0.7, 0],
            scale: [0.7, 1.15, 0.85],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export const AmbientPetals: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {AMBIENT_PETALS.map((petal) => (
        <motion.svg
          key={petal.id}
          viewBox="0 0 24 24"
          className="absolute top-[-24px]"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
          }}
          animate={{
            y: ['-5vh', '105vh'],
            x: [0, petal.drift, -petal.drift * 0.5],
            rotate: [0, 180, 360],
            opacity: [0, 0.75, 0.75, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <path
            d="M12 2 C18 4, 21 10, 18 16 C15 21, 9 22, 6 17 C3 12, 6 4, 12 2 Z"
            fill={petal.id % 2 === 0 ? '#E8B4B8' : '#A12147'}
            opacity="0.85"
          />
        </motion.svg>
      ))}
    </div>
  );
};

export interface BlessingBurst {
  id: number;
}

interface FlowerShowerOverlayProps {
  bursts: BlessingBurst[];
  showToast: boolean;
  onBurstComplete: (id: number) => void;
}

interface PetalSpec {
  key: string;
  left: number;
  size: number;
  delay: number;
  duration: number;
  sway: number;
  spin: number;
  kind: 'petal-rose' | 'petal-blush' | 'sparkle';
}

function createBurstParticles(burstId: number): PetalSpec[] {
  const items: PetalSpec[] = [];
  for (let i = 0; i < 34; i++) {
    const mod = i % 5;
    items.push({
      key: `${burstId}-${i}`,
      left: (i * 2.95 + (burstId % 7)) % 98,
      size: mod === 0 ? 12 : 14 + (i % 4) * 3,
      delay: (i % 10) * 0.14,
      duration: 3.1 + (i % 5) * 0.45,
      sway: (i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 14),
      spin: (i % 2 === 0 ? 1 : -1) * (180 + (i % 3) * 120),
      kind: mod === 0 ? 'sparkle' : i % 2 === 0 ? 'petal-rose' : 'petal-blush',
    });
  }
  return items;
}

const SingleBurst: React.FC<{
  burstId: number;
  onComplete: (id: number) => void;
}> = ({ burstId, onComplete }) => {
  const [particles] = useState<PetalSpec[]>(() => createBurstParticles(burstId));
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete(burstId);
    }, prefersReduced ? 2200 : 5400);
    return () => window.clearTimeout(timer);
  }, [burstId, onComplete, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) =>
        p.kind === 'sparkle' ? (
          <motion.svg
            key={p.key}
            viewBox="0 0 24 24"
            className="absolute top-[-20px]"
            style={{ left: `${p.left}%`, width: p.size, height: p.size }}
            initial={{ y: -20, opacity: 0, scale: 0.4 }}
            animate={{
              y: ['0vh', '104vh'],
              x: [0, p.sway * 0.5, -p.sway * 0.3],
              opacity: [0, 1, 0.9, 0],
              scale: [0.5, 1.2, 0.7],
              rotate: [0, 180],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: 'easeOut',
            }}
          >
            <path
              d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z"
              fill="#F5DA81"
            />
          </motion.svg>
        ) : (
          <motion.svg
            key={p.key}
            viewBox="0 0 28 28"
            className="absolute top-[-30px]"
            style={{ left: `${p.left}%`, width: p.size, height: p.size }}
            initial={{ y: -30, opacity: 0 }}
            animate={{
              y: ['0vh', '106vh'],
              x: [0, p.sway, -p.sway * 0.4, p.sway * 0.25],
              rotate: [0, p.spin],
              opacity: [0, 0.95, 0.9, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M14 2 C21 5, 25 12, 21 19 C17 25, 10 26, 6 20 C2 14, 7 5, 14 2 Z"
              fill={p.kind === 'petal-rose' ? '#9C1D42' : '#E8B4B8'}
            />
            <path
              d="M14 4 C17 9, 17 16, 13 22"
              stroke="#FFF8E7"
              strokeOpacity="0.28"
              strokeWidth="1"
              fill="none"
            />
          </motion.svg>
        )
      )}
    </div>
  );
};

export const FlowerShowerOverlay: React.FC<FlowerShowerOverlayProps> = ({
  bursts,
  showToast,
  onBurstComplete,
}) => (
  <>
    {bursts.map((b) => (
      <SingleBurst key={b.id} burstId={b.id} onComplete={onBurstComplete} />
    ))}
    {showToast && (
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.95 }}
        role="status"
        aria-live="polite"
        className="fixed bottom-24 left-1/2 z-[75] -translate-x-1/2 rounded-full border border-[#D4AF37]/70 bg-[#350B18]/95 px-6 py-3 text-center shadow-gold-glow backdrop-blur-md"
      >
        <p className="font-serif-royal text-base sm:text-lg font-medium tracking-wide text-[#FFF8E7]">
          ✨ Thank you for your love and blessings! ✨
        </p>
      </motion.div>
    )}
  </>
);
