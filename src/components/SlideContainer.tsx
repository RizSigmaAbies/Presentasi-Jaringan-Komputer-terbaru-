import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';

interface SlideContainerProps {
  slideKey: string;
  direction: number;
  children: ReactNode;
}

export function SlideContainer({ slideKey, direction, children }: SlideContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  const variants = {
    enter: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            x: dir >= 0 ? 40 : -40,
            opacity: 0,
          },
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            x: dir >= 0 ? -40 : 40,
            opacity: 0,
          },
  };

  return (
    <div className="relative flex-1 w-full overflow-y-auto overflow-x-hidden flex items-center justify-center px-6 py-6 md:px-10 md:py-8">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={slideKey}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[1200px] mx-auto my-auto"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
