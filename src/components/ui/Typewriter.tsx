import { useEffect, useState } from "react";

export function Typewriter({ text: full, className = "" }: { text: string; className?: string }) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "hold" | "deleting">("typing");

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (text.length < full.length)
        t = setTimeout(() => setText(full.slice(0, text.length + 1)), 75);
      else t = setTimeout(() => setPhase("hold"), 2200);
    } else if (phase === "hold") {
      t = setTimeout(() => setPhase("deleting"), 1600);
    } else {
      if (text.length > 0) t = setTimeout(() => setText(full.slice(0, text.length - 1)), 35);
      else setPhase("typing");
    }
    return () => clearTimeout(t);
  }, [text, phase, full]);

  return (
    <span className={className}>
      <span className="gold-shimmer">{text}</span>
      <span className="inline-block w-[3px] h-[0.9em] align-middle ml-1 bg-[color:var(--gold)] animate-[blink_1s_steps(2)_infinite]" />
    </span>
  );
}
