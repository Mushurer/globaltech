import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  distance?: number;
}

export function MotionReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 22,
}: MotionRevealProps) {
  const initialOffset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'left'
      ? { x: -distance, y: 0 }
      : direction === 'right'
      ? { x: distance, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#14B88A] origin-left z-[60] pointer-events-none"
    />
  );
}
