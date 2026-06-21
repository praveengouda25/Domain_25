import { CheckCircle2, ShieldCheck, Target, Users, BarChart3 } from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ReadMore } from "@/components/ui/ReadMore";

const HIGHLIGHTS = [
  "Independent, non-partisan strategic counsel",
  "Data-first decision making",
  "Ethical, transparent, accountable",
];

const CARDS = [
  { icon: ShieldCheck, t: "Mission", d: "Empower leaders & communities with strategy that wins." },
  { icon: Target, t: "Vision", d: "A more informed, engaged and empowered India." },
  { icon: Users, t: "Values", d: "Integrity, innovation, lasting impact." },
  { icon: BarChart3, t: "Approach", d: "Research-led, tech-enabled, ground-tested." },
];

export function About() {
  return (
    <Section id="about">
      <div className="container mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
        <div>
          <Eyebrow>Who We Are</Eyebrow>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground tracking-tight">
            A trusted partner for India's leaders.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            VISTARX delivers strategic consulting, marketing and community engagement — combining
            research, technology and refined craft for political leaders and enterprises.
          </p>
          <ul className="mt-4 space-y-2">
            {HIGHLIGHTS.map((t) => (
              <li key={t} className="flex gap-2.5 items-start text-sm text-foreground/80">
                <CheckCircle2 className="text-[color:var(--gold)] mt-0.5 shrink-0" size={16} /> {t}
              </li>
            ))}
          </ul>
          <ReadMore labelMore="Read more about us" labelLess="Show less">
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                Founded to elevate political and corporate consulting in India — strategists,
                researchers, technologists and creative directors under one disciplined roof.
              </p>
              <p>
                We invest in long-term relationships. Every mandate is led by senior partners,
                supported by domain analysts and grounded in primary field research.
              </p>
              <p>
                Our work spans campaign strategy, business growth, digital transformation, public
                relations and community development — built on integrity and measurable outcomes.
              </p>
              <p>
                From Tier-1 metros to constituency-level outreach, our teams have shaped narratives,
                won mandates and built enduring brands — quietly, ethically and with results.
              </p>
            </div>
          </ReadMore>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          {CARDS.map(({ icon: Icon, t, d }) => (
            <div
              key={t}
              className="luxury-card p-4 sm:p-5 !shadow-none hover:!shadow-[var(--shadow-luxury)]"
            >
              <Icon className="text-[color:var(--gold)]" size={22} strokeWidth={1.6} />
              <h3 className="mt-2 font-semibold text-foreground text-sm sm:text-base">{t}</h3>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
