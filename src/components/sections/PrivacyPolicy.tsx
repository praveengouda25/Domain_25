import { Shield, Lock, Eye, FileCheck, Database, UserCheck, type LucideIcon } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ReadMore } from "@/components/ui/ReadMore";

type Highlight = { icon: LucideIcon; title: string; desc: string };

const HIGHLIGHTS: Highlight[] = [
  {
    icon: Shield,
    title: "Citizen Data Protection",
    desc: "Rigorous safeguards for personal and community information at every touchpoint.",
  },
  {
    icon: Lock,
    title: "Voter Information Security",
    desc: "Encrypted handling of voter data with strict access controls during campaigns.",
  },
  {
    icon: Eye,
    title: "Transparent Practices",
    desc: "Clear policies on data use, retention and ethical political engagement.",
  },
  {
    icon: FileCheck,
    title: "Compliance Standards",
    desc: "Alignment with privacy regulations and election commission guidelines.",
  },
];

export function PrivacyPolicy() {
  return (
    <Section
      id="privacy"
      style={{ background: "linear-gradient(180deg,#F5F4F0 0%, #FAFAF8 100%)" }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Data Protection"
          title="Privacy, Trust & Data Protection"
          description="Protecting community information with transparency, responsibility, and security."
        />

        <div className="mt-5 sm:mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-6xl mx-auto">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-4 sm:p-5 rounded-2xl glass border border-[color:var(--border)] hover:border-[color:var(--gold)]/50 hover:shadow-[var(--shadow-luxury)] transition-all duration-500 group"
            >
              <div className="w-10 h-10 rounded-xl bg-foreground/5 border border-[color:var(--gold)]/30 flex items-center justify-center text-[color:var(--gold)] group-hover:scale-105 transition">
                <Icon size={18} strokeWidth={1.6} />
              </div>
              <h3 className="mt-3 font-semibold text-foreground text-sm sm:text-base">{title}</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <ReadMore
          labelMore="Read full privacy policy"
          labelLess="Show less"
          className="max-w-4xl mx-auto"
        >
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <div className="flex gap-3 items-start">
              <Database className="text-[color:var(--gold)] shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-semibold text-foreground mb-1">
                  Secure Storage & Controlled Access
                </h4>
                <p>
                  All campaign data, voter information and community records are stored on encrypted
                  infrastructure with role-based access. Data is segregated by client and mandate,
                  with audit trails for every access event.
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <UserCheck className="text-[color:var(--gold)] shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-semibold text-foreground mb-1">
                  Ethical Use of Political Information
                </h4>
                <p>
                  We commit to the ethical collection, processing and use of political and community
                  information — never selling data, never sharing without consent, and always
                  operating within legal and electoral frameworks.
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Campaign Data Confidentiality</h4>
              <p>
                During elections and active campaigns, all strategic documents, voter analytics and
                communication plans remain strictly confidential. Team members sign NDAs and operate
                on need-to-know principles with dedicated secure workspaces.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Data Retention & Deletion</h4>
              <p>
                Client data is retained only for the duration of engagement plus agreed archival
                periods. Upon request or contract completion, data is securely deleted in compliance
                with applicable regulations.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Our Commitment to Trust</h4>
              <p>
                VISTARX Solutions Pvt. Ltd. treats data protection as a core value — not a checkbox.
                We invest in security infrastructure, staff training and transparent policies so our
                partners and communities can engage with confidence.
              </p>
            </div>
          </div>
        </ReadMore>
      </div>
    </Section>
  );
}
