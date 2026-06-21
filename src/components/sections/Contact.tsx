import { Phone, Mail, MapPin } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { PUBLIC_EMAIL, PHONE, PHONE_TEL, OFFICE_ADDRESS } from "@/lib/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Contact() {
  const mapsQuery = encodeURIComponent(OFFICE_ADDRESS);

  return (
    <Section id="contact">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <BrandLogo className="h-20 sm:h-24 max-w-[200px] mx-auto mb-3 drop-shadow-[0_4px_16px_rgba(200,169,107,0.35)]" />
          <SectionHeader eyebrow="Contact" title="Let's begin a conversation." />
        </div>
        <div className="mt-5 sm:mt-6 grid sm:grid-cols-3 gap-2.5 sm:gap-4 max-w-4xl mx-auto">
          {[
            { icon: Phone, t: "Call", d: PHONE, href: `tel:${PHONE_TEL}`, label: `Call ${PHONE}` },
            {
              icon: Mail,
              t: "Email",
              d: PUBLIC_EMAIL,
              href: `mailto:${PUBLIC_EMAIL}`,
              label: `Email ${PUBLIC_EMAIL}`,
            },
            {
              icon: MapPin,
              t: "Visit",
              d: "Bengaluru, India",
              href: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
              label: "Visit our Bengaluru office",
              external: true,
            },
          ].map(({ icon: Icon, t, d, href, label, external }) => (
            <a
              key={t}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              aria-label={label}
              className="tap p-4 sm:p-5 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur text-center hover:shadow-[var(--shadow-luxury)] hover:border-[color:var(--gold)] hover:-translate-y-0.5 transition-all duration-500"
            >
              <div className="w-10 h-10 rounded-full border border-[color:var(--gold)]/50 mx-auto flex items-center justify-center text-[color:var(--gold)]">
                <Icon size={18} strokeWidth={1.6} />
              </div>
              <div className="mt-2 font-semibold text-foreground text-sm">{t}</div>
              <div className="text-xs text-muted-foreground mt-0.5 break-words">{d}</div>
            </a>
          ))}
        </div>
        <div className="mt-4 max-w-5xl mx-auto grid lg:grid-cols-2 gap-3 sm:gap-4 items-stretch">
          <div className="p-4 sm:p-6 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur">
            <div className="flex items-start gap-3">
              <MapPin className="text-[color:var(--gold)] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <div className="font-semibold text-foreground text-sm">Head Office</div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed whitespace-pre-line">
                  {OFFICE_ADDRESS}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="tap inline-flex items-center gap-2 px-3 py-2 rounded-full bg-foreground text-[color:var(--primary-foreground)] text-xs font-medium"
                  >
                    <Phone size={13} /> Call
                  </a>
                  <a
                    href={`mailto:${PUBLIC_EMAIL}`}
                    className="tap inline-flex items-center gap-2 px-3 py-2 rounded-full border border-foreground/20 text-foreground text-xs font-medium hover:border-foreground/60 transition"
                  >
                    <Mail size={13} /> Email
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[color:var(--border)] min-h-[200px] sm:min-h-[240px] bg-white/40">
            <iframe
              title="VISTARX Solutions Location"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="w-full h-full min-h-[200px] sm:min-h-[240px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
