import { useState } from "react";
import {
  Vote,
  Megaphone,
  Briefcase,
  Newspaper,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ReadMore } from "@/components/ui/ReadMore";

type Service = {
  icon: LucideIcon;
  t: string;
  short: string;
  full: string;
};

/** Five primary services — Event & Public Engagement moved to expanded capabilities */
const SERVICES: Service[] = [
  {
    icon: Vote,
    t: "Political Campaign Management",
    short: "End-to-end voter engagement, booth coordination and political branding.",
    full: "Complete campaign lifecycle — constituency mapping, volunteer programs, booth-level coordination, narrative development and election-day operations with real-time war-room support.",
  },
  {
    icon: Megaphone,
    t: "Digital Marketing & Branding",
    short: "Social media, targeted ads and premium content for trust and visibility.",
    full: "Full-funnel digital presence — content strategy, paid social, programmatic advertising, influencer partnerships, reputation management and analytics-driven optimization.",
  },
  {
    icon: Briefcase,
    t: "Business & Growth Consulting",
    short: "Strategic planning and digital transformation for enterprises.",
    full: "Market analysis, business development roadmaps, operational efficiency, startup scaling and enterprise digital transformation with measurable KPIs.",
  },
  {
    icon: Newspaper,
    t: "Public Relations",
    short: "Stakeholder engagement, media outreach and crisis communication.",
    full: "Press releases, executive positioning, media training, crisis playbooks, stakeholder mapping and long-form thought leadership across print, broadcast and digital.",
  },
  {
    icon: HeartHandshake,
    t: "Community & Social Impact",
    short: "Civic awareness, youth empowerment and volunteer programs.",
    full: "Grassroots mobilization, education outreach, sustainability initiatives, CSR programs and community dashboards with transparent impact reporting.",
  },
];

function ServiceCard({ icon: Icon, t, short, full }: Service) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="luxury-card group p-4 sm:p-5">
      <div className="w-10 h-10 rounded-xl border border-[color:var(--gold)]/50 flex items-center justify-center text-[color:var(--gold)] group-hover:scale-105 transition">
        <Icon size={18} strokeWidth={1.6} />
      </div>
      <h3 className="mt-3 font-semibold text-foreground text-base sm:text-lg">{t}</h3>
      <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
        {short}
      </p>
      {expanded && (
        <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed animate-fade-up">
          {full}
        </p>
      )}
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="tap mt-2 text-xs font-semibold text-[color:var(--gold)] hover:text-foreground transition"
        aria-expanded={expanded}
      >
        {expanded ? "Show less" : "Expand details"}
      </button>
    </div>
  );
}

export function Services() {
  return (
    <Section
      id="services"
      style={{ background: "linear-gradient(180deg,#F5F4F0 0%, #FAFAF8 100%)" }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="What We Do"
          title="Premium services, end-to-end."
          description="Consulting, marketing and engagement — delivered with discipline."
        />
        <div className="mt-5 sm:mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 max-w-5xl mx-auto">
          {SERVICES.map((s) => (
            <ServiceCard key={s.t} {...s} />
          ))}
        </div>
        <div className="max-w-3xl mx-auto text-center mt-4">
          <ReadMore labelMore="Explore full capability stack" labelLess="Collapse capabilities">
            <div className="grid sm:grid-cols-2 gap-3 text-left">
              {[
                [
                  "Research & Polling",
                  "Constituency mapping, opinion polls and sentiment tracking.",
                ],
                ["Creative Studio", "Film, photography, design and copy for premium narratives."],
                [
                  "Event & Public Engagement",
                  "Awareness campaigns, leadership programs and cultural events at scale.",
                ],
                ["War Room & Analytics", "Real-time dashboards and rapid response during cycles."],
                ["Digital Performance", "Programmatic, paid social and conversion-first funnels."],
                [
                  "Reputation Management",
                  "Crisis playbooks, narrative correction and positioning.",
                ],
                [
                  "Field Operations",
                  "Booth mobilization, volunteer training and door-to-door programs.",
                ],
              ].map(([t, d]) => (
                <div key={t} className="luxury-card p-4 !shadow-none">
                  <div className="font-semibold text-foreground text-sm">{t}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{d}</div>
                </div>
              ))}
            </div>
          </ReadMore>
        </div>
      </div>
    </Section>
  );
}
