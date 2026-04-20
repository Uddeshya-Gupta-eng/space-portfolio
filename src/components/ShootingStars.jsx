import { useMemo } from "react";

/**
 * Pure CSS shooting stars — no WebGL, no canvas, zero GPU load.
 * Each star has a random position, angle, length, duration, and delay.
 */
export default function ShootingStars({ count = 12 }) {
  const stars = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      top:    `${Math.random() * 60}%`,
      left:   `${Math.random() * 80 - 5}%`,
      angle:  `${-20 - Math.random() * 30}deg`,
      length: `${100 + Math.random() * 160}px`,
      travel: `${400 + Math.random() * 400}px`,
      dur:    `${2 + Math.random() * 4}s`,
      delay:  `${Math.random() * 10}s`,
    }));
  }, [count]);

  return (
    <>
      {stars.map((s) => (
        <div
          key={s.id}
          className="shooting-star"
          style={{
            "--top":    s.top,
            "--left":   s.left,
            "--angle":  s.angle,
            "--length": s.length,
            "--travel": s.travel,
            "--dur":    s.dur,
            "--delay":  s.delay,
          }}
        />
      ))}
    </>
  );
}
