import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ScrollRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Delay before the reveal transition, in ms. */
  delay?: number;
  /** Intersection threshold (0-1). */
  threshold?: number;
  as?: React.ElementType;
}

/**
 * Wraps children and fades/slides them into view once they scroll
 * into the viewport. Respects prefers-reduced-motion via the
 * `.reveal-init` / `.reveal-in` utility classes.
 */
const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className,
  delay = 0,
  threshold = 0.12,
  as: Component = 'div',
  style,
  ...props
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Component
      ref={ref}
      className={cn('reveal-init', visible && 'reveal-in', className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Component>
  );
};

export default ScrollReveal;
