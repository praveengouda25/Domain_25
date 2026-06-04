import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, Mail, MapPin, MessageCircle, Target, Megaphone, BarChart3, Users, Vote, Newspaper, ShieldCheck, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VISTARX SOLUTIONS PVT. LTD. — Political Consulting & Marketing" },
      { name: "description", content: "Premium political consulting, campaign strategy and marketing agency. Data-driven campaigns, brand building, digital outreach." },
      { property: "og:title", content: "VISTARX SOLUTIONS PVT. LTD." },
      { property: "og:description", content: "Premium political consulting & marketing agency." },
    ],
  }),
  component: Home,
});

// Replace with your real SheetDB endpoint (https://sheetdb.io/api/v1/XXXXX)
const SHEETDB_URL = "https://sheetdb.io/api/v1/REPLACE_ME";
const FORMSUBMIT_EMAIL = "vistarxsolutions@gmail.com";
const WHATSAPP_NUMBER = "918618097974"; // +91 8618097974

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <JoinUs />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#why", label: "Why Us" },
    { href: "#join", label: "Join Us" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold">V</div>
          <div className="leading-tight">
            <div className="font-bold text-primary text-sm sm:text-base">VISTARX SOLUTIONS</div>
            <div className="text-[10px] text-muted-foreground tracking-widest">PVT. LTD.</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">{l.label}</a>
          ))}
          <a href="#join" className="inline-flex items-center px-4 py-2 rounded-md bg-destructive text-destructive-foreground text-sm font-semibold hover:opacity-90 transition">Get Started</a>
        </nav>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="container mx-auto px-4 py-3 flex flex-col gap-3">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium py-1">{l.label}</a>
            ))}
            <a href="#join" onClick={() => setOpen(false)} className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-destructive text-destructive-foreground text-sm font-semibold">Get Started</a>
          </div>
        </div>
      )}
    </header>
  );
}

function AshokaChakra({ size = 320 }: { size?: number }) {
  const spokes = Array.from({ length: 24 });
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className="chakra-spin">
      <circle cx="100" cy="100" r="92" fill="none" stroke="#1B2A5B" strokeWidth="4" />
      <circle cx="100" cy="100" r="12" fill="#1B2A5B" />
      {spokes.map((_, i) => {
        const angle = (i * 360) / 24;
        return (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <line x1="100" y1="100" x2="100" y2="12" stroke="#1B2A5B" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="100" cy="16" r="3" fill="#1B2A5B" />
          </g>
        );
      })}
    </svg>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="container mx-auto px-4 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-destructive" /> India's Premier Political Consultancy
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-[1.05]">
            Shaping Leaders.<br />
            <span className="text-destructive">Building Movements.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            VISTARX Solutions Pvt. Ltd. is a premium political consulting and marketing agency delivering data-driven strategy, powerful campaigns, and lasting electoral impact across India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#join" className="inline-flex items-center px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:opacity-90 transition shadow-lg">Join the Movement</a>
            <a href="#services" className="inline-flex items-center px-6 py-3 rounded-md border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition">Our Services</a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[["50+", "Campaigns"], ["12", "States"], ["100%", "Strategy"]].map(([n, l]) => (
              <div key={l}>
                <div className="text-2xl sm:text-3xl font-bold text-primary">{n}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center items-center relative">
          <div className="tricolor-glow">
            <div className="rounded-full bg-white p-8">
              <AshokaChakra size={300} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">About VISTARX Solutions</h2>
          <div className="w-16 h-1 bg-destructive mt-3" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            VISTARX SOLUTIONS PVT. LTD. is a full-spectrum political consulting and marketing firm built on a foundation of research, technology, and grassroots intelligence. We help political parties, candidates, and public figures craft winning narratives, mobilize voters, and lead with conviction.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            From booth-level micro-targeting to national brand strategy, our team of strategists, data scientists, creatives, and ground operatives delivers measurable outcomes — every cycle, every constituency.
          </p>
          <ul className="mt-6 space-y-2">
            {["Independent, non-partisan strategic counsel", "Data-first decision making", "Ethical, transparent operations"].map(t => (
              <li key={t} className="flex gap-2 items-start text-sm"><CheckCircle2 className="text-destructive mt-0.5 shrink-0" size={18} /> {t}</li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: ShieldCheck, t: "Mission", d: "Empower visionary leaders with strategy that wins." },
            { icon: Target, t: "Vision", d: "A more informed, engaged Indian democracy." },
            { icon: Users, t: "Values", d: "Integrity, innovation, and impact." },
            { icon: BarChart3, t: "Approach", d: "Research-led, tech-enabled, ground-tested." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition">
              <Icon className="text-destructive" size={28} />
              <h3 className="mt-3 font-bold text-primary">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    { icon: Target, t: "Campaign Strategy", d: "End-to-end electoral strategy, constituency analysis, and war-room operations." },
    { icon: BarChart3, t: "Data & Research", d: "Surveys, polling, voter segmentation, sentiment tracking and predictive analytics." },
    { icon: Megaphone, t: "Digital Marketing", d: "Social media, paid ads, influencer outreach and reputation management." },
    { icon: Newspaper, t: "Media & PR", d: "Press relations, content production, interviews and crisis communications." },
    { icon: Users, t: "Grassroots Mobilization", d: "Booth management, volunteer programs and door-to-door outreach." },
    { icon: Vote, t: "Election Management", d: "Logistics, compliance, polling-day operations and result-day support." },
  ];
  return (
    <section id="services" className="py-20" style={{ background: "var(--gradient-navy)" }}>
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Our Services</h2>
          <div className="w-16 h-1 bg-destructive mt-3 mx-auto" />
          <p className="mt-4 text-white/80">A complete suite of political consulting and marketing services, delivered with precision.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="p-6 rounded-xl bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 transition">
              <div className="w-12 h-12 rounded-lg bg-destructive flex items-center justify-center text-destructive-foreground">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 font-bold text-white text-lg">{t}</h3>
              <p className="mt-2 text-sm text-white/70">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const points = [
    "Proven track record across multiple states and election cycles",
    "Proprietary data and analytics infrastructure",
    "In-house creative, content, and production studio",
    "24/7 war-room and rapid response team",
    "Senior leadership with national campaign experience",
    "Strict confidentiality and ethical standards",
  ];
  return (
    <section id="why" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Why Choose VISTARX</h2>
          <div className="w-16 h-1 bg-destructive mt-3 mx-auto" />
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {points.map(p => (
            <div key={p} className="flex items-start gap-3 p-5 rounded-lg border border-border bg-card hover:border-destructive transition">
              <CheckCircle2 className="text-destructive shrink-0 mt-0.5" />
              <p className="text-foreground">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JoinUs() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());
    setStatus("submitting");

    // 1) FormSubmit → email to vistarxsolutions@gmail.com
    const emailReq = fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...payload,
        _subject: "New Join Us submission — VISTARX",
        _cc: "praveengoudru25@gmail.com",
        _template: "table",
      }),
    });

    // 2) SheetDB → save to Google Sheet
    const sheetReq = fetch(SHEETDB_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ data: { ...payload, submitted_at: new Date().toISOString() } }),
    }).catch(() => null);

    try {
      const [emailRes] = await Promise.all([emailReq, sheetReq]);
      if (emailRes.ok) {
        setStatus("success");
        form.reset();
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="join" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Join Us</h2>
          <div className="w-16 h-1 bg-destructive mt-3" />
          <p className="mt-6 text-muted-foreground">
            Whether you're a candidate, party functionary, volunteer, or media professional — partner with VISTARX to shape India's political future.
          </p>
          <div className="mt-8 space-y-4">
            {[
              ["For Candidates", "Personalized strategy, brand and campaign management."],
              ["For Parties", "Statewide programs, data infrastructure, and command-centers."],
              ["For Talent", "Join our team of strategists, analysts and creatives."],
            ].map(([t, d]) => (
              <div key={t} className="p-4 rounded-lg bg-white border border-border">
                <div className="font-bold text-primary">{t}</div>
                <div className="text-sm text-muted-foreground">{d}</div>
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={onSubmit} className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-xl">
          <h3 className="text-xl font-bold text-primary">Get in touch</h3>
          <p className="text-sm text-muted-foreground">We'll respond within one business day.</p>
          <div className="mt-5 grid sm:grid-cols-2 gap-4">
            <Field label="Full Name" name="name" required />
            <Field label="Phone" name="phone" type="tel" required />
            <Field label="Email" name="email" type="email" required className="sm:col-span-2" />
            <Field label="City / Constituency" name="location" className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1">I am a…</label>
              <select name="role" required className="w-full h-10 px-3 rounded-md border border-input bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">Select</option>
                <option>Candidate</option>
                <option>Party Representative</option>
                <option>Volunteer</option>
                <option>Media / Journalist</option>
                <option>Talent / Job Seeker</option>
                <option>Other</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1">Message</label>
              <textarea name="message" rows={4} className="w-full px-3 py-2 rounded-md border border-input bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Tell us about your goals…" />
            </div>
          </div>
          <button type="submit" disabled={status === "submitting"} className="mt-6 w-full inline-flex items-center justify-center px-6 py-3 rounded-md bg-destructive text-destructive-foreground font-semibold hover:opacity-90 transition disabled:opacity-60">
            {status === "submitting" ? "Sending…" : "Submit"}
          </button>
          {status === "success" && (
            <p className="mt-3 text-sm text-green-700 font-medium">Thank you! We've received your details and will reach out shortly.</p>
          )}
          {status === "error" && (
            <p className="mt-3 text-sm text-destructive font-medium">Something went wrong. Please try again or WhatsApp us.</p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, className = "" }: { label: string; name: string; type?: string; required?: boolean; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-foreground mb-1">{label}{required && <span className="text-destructive"> *</span>}</label>
      <input name={name} type={type} required={required} className="w-full h-10 px-3 rounded-md border border-input bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
    </div>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Contact Us</h2>
          <div className="w-16 h-1 bg-destructive mt-3 mx-auto" />
        </div>
        <div className="mt-12 grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {[
            { icon: Phone, t: "Call", d: "+91 86180 97974", href: "tel:+918618097974" },
            { icon: Mail, t: "Email", d: "vistarxsolutions@gmail.com", href: "mailto:vistarxsolutions@gmail.com" },
            { icon: MessageCircle, t: "WhatsApp", d: "Chat with us", href: `https://wa.me/${WHATSAPP_NUMBER}` },
          ].map(({ icon: Icon, t, d, href }) => (
            <a key={t} href={href} target="_blank" rel="noreferrer" className="p-6 rounded-xl border border-border bg-card text-center hover:shadow-lg hover:border-destructive transition">
              <div className="w-12 h-12 rounded-full bg-primary mx-auto flex items-center justify-center text-primary-foreground">
                <Icon size={22} />
              </div>
              <div className="mt-3 font-bold text-primary">{t}</div>
              <div className="text-sm text-muted-foreground mt-1">{d}</div>
            </a>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <MapPin size={16} className="text-destructive" /> India
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-10">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
        <div>
          <div className="font-bold text-lg">VISTARX SOLUTIONS PVT. LTD.</div>
          <p className="text-sm text-white/70 mt-2">Premium political consulting & marketing agency, proudly built in India.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Quick Links</div>
          <ul className="space-y-1 text-sm text-white/80">
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#join" className="hover:text-white">Join Us</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Reach Us</div>
          <ul className="space-y-1 text-sm text-white/80">
            <li>+91 86180 97974</li>
            <li>vistarxsolutions@gmail.com</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
        <div>© {new Date().getFullYear()} VISTARX SOLUTIONS PVT. LTD. All rights reserved.</div>
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-saffron inline-block" /><span className="w-2 h-2 rounded-full bg-white inline-block" /><span className="w-2 h-2 rounded-full bg-india-green inline-block" /> Proudly Indian</div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
    >
      <MessageCircle size={26} />
    </a>
  );
}
