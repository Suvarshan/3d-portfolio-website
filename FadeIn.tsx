import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'nav' | 'section' | 'span';
}

/**
 * FadeIn — scroll/mount-triggered reveal wrapper.
 *
 * Wraps any element and animates it from an offset + zero opacity
 * into its natural resting position. Fires once, the first time it
 * enters the viewport (or immediately if already in view on mount,
 * e.g. the hero section).
 *
 * Usage:
 *   <FadeIn delay={0.15} y={40}>
 *     <h1>Hi, i'm suvarshan</h1>
 *   </FadeIn>
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
  as = 'div',
}: FadeInProps) {
  const sharedProps: HTMLMotionProps<'div'> = {
    className,
    initial: { opacity: 0, x, y },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, margin: '50px', amount: 0 },
    transition: { delay, duration, ease: [0.25, 0.1, 0.25, 1] },
  };

  switch (as) {
    case 'nav':
      return <motion.nav {...sharedProps}>{children}</motion.nav>;
    case 'section':
      return <motion.section {...sharedProps}>{children}</motion.section>;
    case 'span':
      return <motion.span {...sharedProps}>{children}</motion.span>;
    default:
      return <motion.div {...sharedProps}>{children}</motion.div>;
  }
}
