import React, { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Music,
  Pause,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { MusicController } from '../hooks/useWeddingMusic';
import { getCoupleInitials } from '../utils/weddingHelpers';
import {
  MandalaWatermark,
  MonogramCrest,
  RoyalDivider,
} from './ornaments/RoyalOrnaments';

interface FooterSectionProps {
  music: MusicController;
  onReplayOpening: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  music,
  onReplayOpening,
}) => {
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const initials = getCoupleInitials(
    weddingConfig.couple.brideName,
    weddingConfig.couple.groomName,
    weddingConfig.couple.customInitials
  );

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setShareNote('Please copy the URL from your browser address bar.');
      window.setTimeout(() => setShareNote(null), 2600);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `Wedding Invitation — ${weddingConfig.couple.brideName} & ${weddingConfig.couple.groomName}`,
      text: `Together with our families, celebrate the wedding of ${weddingConfig.couple.brideName} & ${weddingConfig.couple.groomName} on ${weddingConfig.dates.weddingDate}.`,
      url: window.location.href,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
      }
    }
    await handleCopyLink();
    setShareNote('Link copied — ready to share with family & friends!');
    window.setTimeout(() => setShareNote(null), 2600);
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#D4AF37]/40 bg-[#350B18] px-4 py-16 sm:px-6 lg:px-8 text-center text-[#FFF8E7]">
      <MandalaWatermark className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 text-[#D4AF37]/8" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="flex justify-center">
          <MonogramCrest
            left={initials.left}
            right={initials.right}
            size="lg"
          />
        </div>

        <h2 className="mt-6 font-script-couple text-4xl sm:text-6xl text-gold-gradient">
          {weddingConfig.couple.brideName}{' '}
          <span className="font-serif-royal text-2xl sm:text-4xl text-[#FFF8E7]">
            &amp;
          </span>{' '}
          {weddingConfig.couple.groomName}
        </h2>

        <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.24em] text-[#E8B4B8]">
          {weddingConfig.dates.weddingDate} • {weddingConfig.venue.name}
        </p>

        <RoyalDivider className="my-6" tone="gold" />

        <p className="font-serif-royal text-xl sm:text-2xl italic text-[#FFF8E7]/90">
          &ldquo;Thank You for Being Part of Our Journey&rdquo;
        </p>

        {/* Action Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#650F29]/70 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#FFF8E7] transition hover:border-[#F5DA81] hover:bg-[#650F29]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Replay Opening</span>
          </button>

          <button
            type="button"
            onClick={music.togglePlay}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#650F29]/70 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#FFF8E7] transition hover:border-[#F5DA81] hover:bg-[#650F29]"
          >
            {music.isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Pause Music</span>
              </>
            ) : (
              <>
                <Music className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Play Music</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#650F29]/70 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#FFF8E7] transition hover:border-[#F5DA81] hover:bg-[#650F29]"
          >
            <Share2 className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Share Invitation</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#650F29]/70 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#FFF8E7] transition hover:border-[#F5DA81] hover:bg-[#650F29]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#F5DA81]" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Copy Invitation Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 rounded-full border border-[#F5DA81] bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#350B18] transition hover:brightness-105"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>

        {shareNote && (
          <p className="mt-4 text-xs text-[#F5DA81]" role="status">
            {shareNote}
          </p>
        )}

        <p className="mt-10 text-[11px] tracking-widest uppercase text-[#E8B4B8]/60">
          Crafted with Love &amp; Heritage Blessings
        </p>
      </div>
    </footer>
  );
};
