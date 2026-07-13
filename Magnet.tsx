import { useRef, useState, useCallback, ReactNode, MouseEvent as ReactMouseEvent } from 'react';

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

/**
 * Magnet — mouse-following magnetic hover effect.
 *
 * Tracks the cursor relative to the wrapped element's center. While the
 * cursor is within `padding` pixels of the element's bounding box, the
 * element subtly translates toward the cursor (divided by `strength`,
 * so higher strength = more resistance / smaller pull).
 *
 * When the cursor leaves that zone, the element eases back to rest.
 *
 * Usage:
 *   <Magnet padding={150} strength={3}>
 *     <img src={profile} alt="Suvarshan Muntha" />
 *   </Magnet>
 */
export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}: MagnetProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: ReactMouseEvent<HTMLDivElement>) => {
      const el = wrapperRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;

      const withinX = e.clientX > rect.left - padding && e.clientX < rect.right + padding;
      const withinY = e.clientY > rect.top - padding && e.clientY < rect.bottom + padding;

      if (withinX && withinY) {
        setIsActive(true);
        setOffset({ x: distX / strength, y: distY / strength });
      } else {
        setIsActive(false);
        setOffset({ x: 0, y: 0 });
      }
    },
    [padding, strength]
  );

  const handleMouseLeave = useCallback(() => {
    setIsActive(false);
    setOffset({ x: 0, y: 0 });
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: isActive ? activeTransition : inactiveTransition,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}
