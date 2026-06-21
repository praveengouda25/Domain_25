import { Target, ShieldCheck } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ReadMore } from "@/components/ui/ReadMore";

export function VisionMission() {
  return (
    <Section id="vision">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader eyebrow="Purpose" title="Vision & Mission" />
        <div className="mt-5 sm:mt-6 grid md:grid-cols-2 gap-3 sm:gap-4 max-w-5xl mx-auto">
          <div className="p-5 sm:p-6 rounded-2xl bg-white/80 backdrop-blur border border-[color:var(--gold)]/40 shadow-[var(--shadow-luxury)] relative overflow-hidden">
            <div
              aria-hidden
              className="absolute -top-12 -right-12 w-36 h-36 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(214,184,122,0.35) 0%, transparent 70%)",
              }}
            />
            <Target size={26} className="text-[color:var(--gold)]" strokeWidth={1.6} />
            <h3 className="mt-3 text-xl font-semibold text-foreground">Our Vision</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              India's most trusted consulting organization — empowering leaders through innovation,
              strategy and meaningful impact.
            </p>
            <ReadMore labelMore="Read full vision" labelLess="Show less">
              <p className="text-sm text-muted-foreground leading-relaxed">
                We envision a nation where every leader, business and citizen has access to
                world-class strategic counsel — bridging governance, technology and community with
                integrity. Our India Development Vision centers on informed citizenship, transparent
                governance and sustainable growth across all states and constituencies.
              </p>
            </ReadMore>
          </div>
          <div className="p-5 sm:p-6 rounded-2xl bg-[color:var(--ivory)] border border-[color:var(--border)] shadow-[var(--shadow-luxury)]">
            <ShieldCheck size={26} className="text-[color:var(--gold)]" strokeWidth={1.6} />
            <h3 className="mt-3 text-xl font-semibold text-foreground">Our Mission</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Bridge governance, communities and technology through practical solutions for
              awareness, growth and sustainable development.
            </p>
            <ReadMore labelMore="Read full mission" labelLess="Show less">
              <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                <p>
                  We deliver end-to-end consulting that connects political leadership with the
                  communities they serve — through ethical campaigning, data-driven strategy and
                  technology-enabled outreach.
                </p>
                <p>
                  Our mission extends to business growth, digital transformation and civic
                  engagement — always with transparency, accountability and measurable outcomes.
                </p>
              </div>
            </ReadMore>
          </div>
        </div>
      </div>
    </Section>
  );
}
