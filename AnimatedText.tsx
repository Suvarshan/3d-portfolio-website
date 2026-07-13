import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

/**
 * AnimatedText — character-by-character scroll-reveal.
 *
 * Splits `text` into individual characters, each wrapped in its own
 * motion.span. As the paragraph scrolls through the viewport (tracked
 * via useScroll with offset ['start 0.8', 'end 0.2']), each character's
 * opacity ramps from 0.2 → 1 based on its position in the string,
 * mapped onto the scroll progress range.
 *
 * Usage:
 *   <AnimatedText text="With more than five years of experience..." />
 */
export default function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, wIdx) => {
        const start = wIdx / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={wIdx} word={word} progress={scrollYProgress} range={[start, end]} />
        );
      })}
    </p>
  );
}

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {word}
    </motion.span>
  );
}
