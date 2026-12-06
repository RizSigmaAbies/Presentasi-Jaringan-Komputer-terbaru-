/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { PresentationLayout } from './components/PresentationLayout';
import { SlideContainer } from './components/SlideContainer';
import { SlideOverviewDrawer } from './components/SlideOverviewDrawer';
import { QuizSection } from './components/quiz/QuizSection';
import { ConclusionSlide } from './components/slides/ConclusionSlide';
import { SlideAESApplications } from './components/slides/SlideAESApplications';
import { SlideAESHistory } from './components/slides/SlideAESHistory';
import { SlideAESKeySizes } from './components/slides/SlideAESKeySizes';
import { SlideAESOperations } from './components/slides/SlideAESOperations';
import { SlideAESProsCons } from './components/slides/SlideAESProsCons';
import { SlideAESStructure } from './components/slides/SlideAESStructure';
import { SlideAgenda } from './components/slides/SlideAgenda';
import { SlideBasicTerms } from './components/slides/SlideBasicTerms';
import { SlideKeyRoles } from './components/slides/SlideKeyRoles';
import { SlideOpening } from './components/slides/SlideOpening';
import { SlideSecretKey } from './components/slides/SlideSecretKey';
import { SlideSymmetricPrinciple } from './components/slides/SlideSymmetricPrinciple';
import { SlideThankYou } from './components/slides/SlideThankYou';
import { PRESENTATION_SLIDES } from './data/presentationData';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = PRESENTATION_SLIDES.length;

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIdx));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [currentIndex, totalSlides]
  );

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframe contexts
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInputFocused =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (isInputFocused) return;

      if (e.key === 'Escape' && isOverviewOpen) {
        setIsOverviewOpen(false);
        return;
      }

      if (isOverviewOpen) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        handleToggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, handleToggleFullscreen, isOverviewOpen]);

  const currentSlide = PRESENTATION_SLIDES[currentIndex];

  const renderSlide = () => {
    switch (currentSlide.id) {
      case 'opening':
        return <SlideOpening onStart={() => goToSlide(1)} />;
      case 'agenda':
        return <SlideAgenda onJumpToSlide={goToSlide} />;
      case 'basic-terms':
        return <SlideBasicTerms />;
      case 'secret-key':
        return <SlideSecretKey />;
      case 'key-roles':
        return <SlideKeyRoles />;
      case 'symmetric-principle':
        return <SlideSymmetricPrinciple />;
      case 'mid-quiz':
        return <QuizSection onContinueToAES={() => goToSlide(7)} />;
      case 'aes-history':
        return <SlideAESHistory />;
      case 'aes-structure':
        return <SlideAESStructure />;
      case 'aes-operations':
        return <SlideAESOperations />;
      case 'aes-key-sizes':
        return <SlideAESKeySizes />;
      case 'aes-pros-cons':
        return <SlideAESProsCons />;
      case 'aes-applications':
        return <SlideAESApplications />;
      case 'conclusion':
        return <ConclusionSlide />;
      case 'thank-you':
        return <SlideThankYou onRestart={() => goToSlide(0)} />;
      default:
        return <SlideOpening onStart={() => goToSlide(1)} />;
    }
  };

  return (
    <>
      <PresentationLayout
        slides={PRESENTATION_SLIDES}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
        onPrev={handlePrev}
        onNext={handleNext}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenOverview={() => setIsOverviewOpen(true)}
      >
        <SlideContainer slideKey={currentSlide.id} direction={direction}>
          {renderSlide()}
        </SlideContainer>
      </PresentationLayout>

      <SlideOverviewDrawer
        isOpen={isOverviewOpen}
        onClose={() => setIsOverviewOpen(false)}
        slides={PRESENTATION_SLIDES}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
      />
    </>
  );
}
