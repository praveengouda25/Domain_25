import { PUBLIC_EMAIL, PHONE, PHONE_TEL } from "@/lib/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer
      className="text-foreground relative border-t border-[color:var(--border)]"
      style={{ background: "linear-gradient(180deg,#F5F4F0 0%, #EDEAE2 100%)" }}
    >
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 grid md:grid-cols-4 gap-6 sm:gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-10 max-w-[130px]" />
            <div>
              <div className="font-semibold text-sm sm:text-base">VISTARX SOLUTIONS PVT. LTD.</div>
              <div className="text-[10px] text-[color:var(--gold)] font-semibold tracking-[0.25em] uppercase">
                Voice of People
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-3 max-w-md leading-relaxed">
            Premium consulting, political strategy, marketing and community engagement — empowering
            leaders across India.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-2 text-xs uppercase tracking-[0.2em] text-[color:var(--gold)]">
            Explore
          </div>
          <ul className="space-y-1.5 text-sm text-foreground/75">
            {[
              ["#about", "About"],
              ["#services", "Services"],
              ["#vision", "Vision & Mission"],
              ["#privacy", "Privacy Policy"],
              ["#join", "Join Community"],
              ["#contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:text-foreground transition">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2 text-xs uppercase tracking-[0.2em] text-[color:var(--gold)]">
            Reach Us
          </div>
          <ul className="space-y-1.5 text-sm text-foreground/75">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="hover:text-foreground transition">
                {PHONE}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${PUBLIC_EMAIL}`}
                className="hover:text-foreground transition break-all"
              >
                {PUBLIC_EMAIL}
              </a>
            </li>
            <li className="text-muted-foreground text-xs mt-1 leading-relaxed">
              Bommasandra Industrial Area, EC City Bengaluru-560105
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[color:var(--border)]">
        <div className="container mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} VISTARX SOLUTIONS PVT. LTD. All rights reserved.</div>
          <div className="tracking-[0.3em] uppercase text-[color:var(--gold)]">Voice of People</div>
        </div>
      </div>
    </footer>
  );
}
