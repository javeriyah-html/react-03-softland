import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/** Counts up/down to `value` with GSAP. Use `from` for a first count-up on mount. */
export default function AnimatedNumber({ value, from, duration = 0.6, delay = 0, suffix = '' }) {
  const start = from ?? value;
  const [display, setDisplay] = useState(start);
  const current = useRef(start);

  useEffect(() => {
    const obj = { v: current.current };
    const tween = gsap.to(obj, {
      v: value, duration, delay, ease: 'power2.out',
      onUpdate: () => {
        current.current = obj.v;
        setDisplay(Math.round(obj.v));
      }
    });
    return () => tween.kill();
  }, [value, duration, delay]);

  return <>{display}{suffix}</>;
}