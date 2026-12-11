import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const ACTIVE_CLASS = 'has-custom-cursor';

/**
 * Decorative cursor for fine pointers. The system cursor is hidden only while the
 * mouse is in use: keyboard navigation, touch input and prefers-reduced-motion all
 * keep the normal system cursor and remove this element.
 */
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [finePointer] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  );
  const enabled = finePointer && !reduceMotion;

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!enabled || !cursor) return;
    const root = document.documentElement;
    const position = { x: 0, y: 0 };
    let frame = 0;

    const show = (visible: boolean) => {
      root.classList.toggle(ACTIVE_CLASS, visible);
      cursor.style.opacity = visible ? '1' : '0';
    };

    const onMouseMove = (e: MouseEvent) => {
      position.x = e.clientX;
      position.y = e.clientY;
      const target = e.target as HTMLElement;
      cursor.classList.toggle('hover', target.closest('a, button, [role="button"], summary') !== null);
      show(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' || e.key.startsWith('Arrow') || e.key === 'Enter' || e.key === ' ') show(false);
    };
    const onLeave = () => show(false);
    const animate = () => {
      cursor.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mouseleave', onLeave);
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(frame);
      root.classList.remove(ACTIVE_CLASS);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <div ref={cursorRef} aria-hidden="true" className="custom-cursor" style={{ opacity: 0, willChange: 'transform' }} />;
}
