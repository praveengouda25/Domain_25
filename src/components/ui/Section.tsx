import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
};

/** Compact section wrapper — ~35% less vertical padding than default */
export function Section({ id, className = "", style, children }: SectionProps) {
  return (
    <section id={id} className={`py-6 sm:py-8 relative ${className}`} style={style}>
      {children}
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground tracking-tight">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 uppercase tracking-[0.28em] font-semibold text-xs sm:text-sm text-[color:var(--gold)]">
      <span className="w-5 h-px bg-[color:var(--gold)]" /> {children}
    </div>
  );
}
