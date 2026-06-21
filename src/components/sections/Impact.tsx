import { Section, SectionHeader } from "@/components/ui/Section";
import { Counter } from "@/components/ui/Counter";

export function Impact() {
  return (
    <Section>
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader eyebrow="By the Numbers" title="Our Impact" />
        <div className="mt-5 sm:mt-6 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 max-w-5xl mx-auto">
          <Counter target={10000} label="Community Members" />
          <Counter target={5000000} label="Campaign Reach" />
          <Counter target={120} label="Business Clients" />
          <Counter target={45} label="Cities Connected" />
        </div>
      </div>
    </Section>
  );
}
