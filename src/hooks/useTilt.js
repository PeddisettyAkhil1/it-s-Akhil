import { useRef, useCallback } from 'react';

/**
 * useTilt — returns props to spread onto a container div.
 * On mouse move, sets CSS vars --rx, --ry, --gx, --gy, --sc on the element.
 * On mouse leave, resets to neutral.
 *
 * @param {number} maxDeg  max tilt in degrees        (default 10)
 * @param {number} scale   scale when hovered         (default 1.03)
 */
export function useTilt(maxDeg = 10, scale = 1.03) {
  const ref = useRef(null);

  const onMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = ((e.clientX - left) / width  - 0.5) * 2;   // -1 … 1
    const y = ((e.clientY - top)  / height - 0.5) * 2;   // -1 … 1
    const rx = (-y * maxDeg).toFixed(2);
    const ry = ( x * maxDeg).toFixed(2);
    const gx = ((x + 1) / 2 * 100).toFixed(1);
    const gy = ((y + 1) / 2 * 100).toFixed(1);
    el.style.setProperty('--rx', `${rx}deg`);
    el.style.setProperty('--ry', `${ry}deg`);
    el.style.setProperty('--gx', `${gx}%`);
    el.style.setProperty('--gy', `${gy}%`);
    el.style.setProperty('--sc', scale);
    // Disable float animation while tilting
    el.style.animationPlayState = 'paused';
  }, [maxDeg, scale]);

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--gx', '50%');
    el.style.setProperty('--gy', '50%');
    el.style.setProperty('--sc', '1');
    el.style.animationPlayState = 'running';
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
