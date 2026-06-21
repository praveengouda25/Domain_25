import { CheckCircle2 } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ReadMore } from "@/components/ui/ReadMore";

const VISIBLE_POINTS = [
  "Proven track record across multiple states and election cycles",
  "Proprietary data and analytics infrastructure",
];

const MORE_POINTS = [
  "In-house creative, content, and production studio",
  "24/7 war-room and rapid response team",
  "Senior leadership with national campaign experience",
  "Strict confidentiality and ethical standards",
];

export function WhyUs() {
  return (
    <Section id="why">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Why VISTARX"
          title="Built for outcomes that endure."
          description="Senior-led engagements with integrated strategy, creative and field operations."
        />
        <div className="mt-5 sm:mt-6 grid md:grid-cols-2 gap-2.5 sm:gap-3 max-w-4xl mx-auto">
          {VISIBLE_POINTS.map((p) => (
            <div
              key={p}
              className="luxury-card flex items-start gap-2.5 p-4 sm:p-5 !shadow-none hover:!shadow-[var(--shadow-luxury)]"
            >
              <CheckCircle2 className="text-[color:var(--gold)] shrink-0 mt-0.5" size={18} />
              <p className="text-foreground/85 text-sm">{p}</p>
            </div>
          ))}
        </div>
        <ReadMore
          labelMore="See all advantages"
          labelLess="Hide advantages"
          className="max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-2.5 sm:gap-3">
            {MORE_POINTS.map((p) => (
              <div
                key={p}
                className="flex items-start gap-2.5 p-4 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur"
              >
                <CheckCircle2 className="text-[color:var(--gold)] shrink-0 mt-0.5" size={16} />
                <p className="text-sm text-foreground/85">{p}</p>
              </div>
            ))}
            {[
              [
                "Senior-led engagements",
                "Every mandate owned by a partner — no template strategies.",
              ],
              [
                "Integrated stack",
                "Strategy, research, creative, digital and field under one roof.",
              ],
              ["Speed without compromise", "War-rooms mobilized in 48 hours without losing rigor."],
              ["Discretion by default", "NDAs, segregated workspaces and need-to-know access."],
            ].map(([t, d]) => (
              <div
                key={t}
                className="p-4 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur"
              >
                <div className="font-semibold text-foreground text-sm">{t}</div>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </ReadMore>
      </div>
    </Section>
  );
}
