import { Bot, Cpu, LineChart, MessageSquare } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ReadMore } from "@/components/ui/ReadMore";

const TECH_HIGHLIGHTS = [
  {
    icon: Cpu,
    t: "AI-Powered Analytics",
    d: "Sentiment analysis, voter segmentation and predictive modeling.",
  },
  {
    icon: LineChart,
    t: "Real-Time Dashboards",
    d: "Live campaign metrics, reach tracking and response monitoring.",
  },
  {
    icon: MessageSquare,
    t: "Omnichannel Engagement",
    d: "Unified messaging across social, SMS, WhatsApp and field.",
  },
  {
    icon: Bot,
    t: "Intelligent Assistants",
    d: "AI chatbots for community support and information delivery.",
  },
];

export function Technology() {
  return (
    <Section id="technology">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Innovation"
          title="Technology Solutions"
          description="Modern tools powering smarter campaigns and community engagement."
        />
        <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-6xl mx-auto">
          {TECH_HIGHLIGHTS.map(({ icon: Icon, t, d }) => (
            <div
              key={t}
              className="p-4 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur hover:border-[color:var(--gold)] transition"
            >
              <Icon className="text-[color:var(--gold)]" size={22} strokeWidth={1.6} />
              <h3 className="mt-2 font-semibold text-foreground text-sm">{t}</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <ReadMore
          labelMore="Explore technology stack"
          labelLess="Show less"
          className="max-w-4xl mx-auto"
        >
          <div className="grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
            <p>
              Our proprietary data infrastructure integrates polling data, social listening, field
              reports and CRM systems into unified intelligence dashboards — enabling leaders to
              make informed decisions in real time.
            </p>
            <p>
              Future Plans include expanded AI capabilities for multilingual content generation,
              automated constituency briefings, blockchain-verified community feedback and enhanced
              privacy-preserving analytics for election cycles.
            </p>
          </div>
        </ReadMore>
      </div>
    </Section>
  );
}

export function Leadership() {
  return (
    <Section id="leadership">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <SectionHeader
          eyebrow="Leadership"
          title="Experienced. Principled. Results-Driven."
          description="Senior partners with national campaign experience lead every engagement."
        />
        <ReadMore labelMore="Meet our leadership philosophy" labelLess="Show less">
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              VISTARX leadership combines decades of experience in political strategy, corporate
              consulting and technology — with a shared commitment to ethical practice and
              measurable outcomes.
            </p>
            <p>
              Every client engagement is partner-led. Our leadership team has shaped campaigns
              across 12+ states, advised Fortune 500 enterprises and built community programs
              reaching millions — always with discretion and integrity.
            </p>
            <p>
              We believe in developing the next generation of strategists through mentorship,
              rigorous training and exposure to diverse mandates — from grassroots mobilization to
              national narrative building.
            </p>
          </div>
        </ReadMore>
      </div>
    </Section>
  );
}
