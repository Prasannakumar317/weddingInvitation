import React from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { MusicController } from '../../hooks/useWeddingMusic';
import { weddingConfig } from '../../config/weddingConfig';

interface FloatingControlsProps {
  music: MusicController;
  onShowerBlessings: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  music,
  onShowerBlessings,
}) => {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5">
      {/* Music control bar */}
      <div
        className="flex items-center gap-1.5 rounded-full border border-[#D4AF37]/65 bg-[#350B18]/92 px-2.5 py-1.5 text-[#FFF8E7] shadow-royal backdrop-blur-md"
        aria-label="Wedding background music controls"
      >
        <button
          type="button"
          onClick={music.togglePlay}
          className="inline-flex items-center gap-2 rounded-full px-2.5 py-1.5 text-xs font-medium transition hover:bg-[#650F29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          aria-label={music.isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          title={weddingConfig.music.title}
        >
          <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#D4AF37]">
            {music.isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-[1px]" />
            )}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] tracking-wide text-[#FFF8E7]/90">
            <Music className="h-3 w-3 text-[#D4AF37]" />
            {music.isPlaying ? 'Music On' : 'Play Music'}
          </span>
        </button>

        <button
          type="button"
          onClick={music.toggleMute}
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#D4AF37] transition hover:bg-[#650F29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          aria-label={music.isMuted ? 'Unmute wedding music' : 'Mute wedding music'}
          title={music.isMuted ? 'Unmute' : 'Mute'}
        >
          {music.isMuted ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Shower Your Blessings floating button */}
      <motion.button
        type="button"
        onClick={onShowerBlessings}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="group inline-flex items-center gap-2 rounded-full border border-[#F5DA81]/80 bg-gradient-to-r from-[#650F29] via-[#801636] to-[#650F29] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FFF8E7] shadow-gold-glow transition hover:border-[#FFF8E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
      >
        <Sparkles className="h-4 w-4 text-[#F5DA81] transition-transform duration-300 group-hover:rotate-12" />
        <span>Shower Your Blessings</span>
      </motion.button>
    </div>
  );
};
