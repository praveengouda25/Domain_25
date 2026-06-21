import { memo } from "react";

function AnimatedBackgroundInner() {
  const particles = Array.from({ length: 14 }).map((_, i) => ({
    left: `${(i * 7.3) % 100}%`,
    top: `${(i * 11.7) % 100}%`,
    delay: `${(i * 0.7) % 9}s`,
    duration: `${9 + (i % 6)}s`,
    size: 3 + (i % 4),
  }));

  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "var(--gradient-luxury)" }}
    >
      <div className="mesh mesh-gold" />
      <div className="mesh mesh-ivory" />
      <div className="mesh mesh-grey" />
      <div className="mesh mesh-saffron" />
      <div className="mesh mesh-green" />
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(250,250,248,0.85)_100%)]" />
    </div>
  );
}

export const AnimatedBackground = memo(AnimatedBackgroundInner);
