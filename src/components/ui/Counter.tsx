import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 2000) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            setVal(Math.floor(p * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);

  return { val, ref };
}

export function Counter({
  target,
  suffix = "+",
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const { val, ref } = useCountUp(target);
  return (
    <div
      ref={ref}
      className="text-center p-4 sm:p-5 rounded-2xl bg-white/70 backdrop-blur border border-[color:var(--border)]"
    >
      <div className="text-xl sm:text-2xl lg:text-4xl font-semibold tracking-tight gold-shimmer">
        {val.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-1.5 text-[9px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
