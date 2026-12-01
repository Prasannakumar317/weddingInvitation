import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { OpeningInvitation } from './components/OpeningInvitation';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoupleIntroSection } from './components/CoupleIntroSection';
import { LoveStorySection } from './components/LoveStorySection';
import { InvitationCardSection } from './components/InvitationCardSection';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { VenueSection } from './components/VenueSection';
import { FamilyBlessingsSection } from './components/FamilyBlessingsSection';
import { RsvpSection } from './components/RsvpSection';
import { FooterSection } from './components/FooterSection';
import {
  BlessingBurst,
  FlowerShowerOverlay,
} from './components/effects/AmbientEffects';
import { FloatingControls } from './components/effects/FloatingControls';
import { useWeddingMusic } from './hooks/useWeddingMusic';

export function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [bursts, setBursts] = useState<BlessingBurst[]>([]);
  const [showBlessingToast, setShowBlessingToast] = useState(false);

  const music = useWeddingMusic();

  // Lock body scroll while full-screen opening invitation gate is active
  useEffect(() => {
    if (showOpening) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showOpening]);

  const triggerBlessingShower = useCallback((showMessage = true) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setBursts((prev) => [...prev, { id }]);
    if (showMessage) {
      setShowBlessingToast(true);
      window.setTimeout(() => {
        setShowBlessingToast(false);
      }, 3600);
    }
  }, []);

  const handleBurstComplete = useCallback((id: number) => {
    setBursts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleOpeningComplete = (withCelebration: boolean) => {
    setShowOpening(false);
    music.startOnInteraction();
    if (withCelebration) {
      triggerBlessingShower(false);
    }
  };

  const handleReplayOpening = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowOpening(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFF8E7] text-[#350B18]">
        <AnimatePresence>
          {showOpening && (
            <OpeningInvitation onComplete={handleOpeningComplete} />
          )}
        </AnimatePresence>

        <Navbar />

        <main>
          <HeroSection />
          <CoupleIntroSection />
          <LoveStorySection />
          <InvitationCardSection />
          <CountdownSection />
          <EventsSection />
          <GallerySection />
          <VenueSection />
          <FamilyBlessingsSection />
          <RsvpSection />
        </main>

        <FooterSection
          music={music}
          onReplayOpening={handleReplayOpening}
        />

        {!showOpening && (
          <FloatingControls
            music={music}
            onShowerBlessings={() => triggerBlessingShower(true)}
          />
        )}

        <FlowerShowerOverlay
          bursts={bursts}
          showToast={showBlessingToast}
          onBurstComplete={handleBurstComplete}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
