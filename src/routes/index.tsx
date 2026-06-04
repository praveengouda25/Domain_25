import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Menu, X, Phone, Mail, MapPin, MessageCircle, Target, Megaphone, BarChart3, Users,
  Vote, Newspaper, ShieldCheck, CheckCircle2, Briefcase, Calendar, HeartHandshake, Bot, Send, Sparkles,
} from "lucide-react";
import logoAsset from "@/assets/vistarx-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VISTARX SOLUTIONS PVT. LTD. — Voice of People" },
      { name: "description", content: "VISTARX Solutions is a premium political consulting, marketing & community engagement firm — strategy, campaigns, digital outreach, and governance support across India." },
      { property: "og:title", content: "VISTARX SOLUTIONS PVT. LTD. — Voice of People" },
      { property: "og:description", content: "Premium political consulting, marketing and community engagement agency." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

// Replace with your real SheetDB endpoint (https://sheetdb.io/api/v1/XXXXX)
const SHEETDB_URL = "https://sheetdb.io/api/v1/REPLACE_ME";
const FORMSUBMIT_EMAIL = "vistarxsolutions@gmail.com";
const WHATSAPP_NUMBER = "918618097974";
const WHATSAPP_MSG = encodeURIComponent(
  "Hello VISTARX Solutions, I would like to join the community and learn more about your services."
);
const LOGO = logoAsset.url;

function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <AnimatedBackground />
      <Nav />
      <Hero />
      <About />
      <Services />
      <VisionMission />
      <Impact />
      <WhyUs />
      <JoinUs />
      <Contact />
      <Footer />
      <WhatsAppFloat />
      <AIAssistant />
    </div>
  );
}

/* ---------- Animated Background ---------- */
function AnimatedBackground() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-white via-[#f5f7fc] to-[#eef1fa]">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(255,255,255,0.7)_100%)]" />
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#vision", label: "Vision & Mission" },
    { href: "#why", label: "Why Us" },
    { href: "#join", label: "Join Community" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-white/40 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={LOGO} alt="VISTARX Solutions Pvt. Ltd." className="h-10 w-auto" />
          <div className="leading-tight hidden sm:block">
            <div className="font-bold text-primary text-sm">VISTARX SOLUTIONS</div>
            <div className="text-[10px] text-destructive tracking-widest font-semibold">VOICE OF PEOPLE</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">{l.label}</a>
          ))}
          <a href="#join" className="inline-flex items-center px-4 py-2 rounded-md bg-destructive text-destructive-foreground text-sm font-semibold hover:opacity-90 transition shadow-md">Join Community</a>
        </nav>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <div className="container mx-auto px-4 py-3 flex flex-col gap-3">
            <div className="flex items-center gap-2 pb-2 border-b border-border">
              <img src={LOGO} alt="VISTARX" className="h-8 w-auto" />
              <span className="font-bold text-primary text-sm">VISTARX SOLUTIONS</span>
            </div>
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium py-1">{l.label}</a>
            ))}
            <a href="#join" onClick={() => setOpen(false)} className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-destructive text-destructive-foreground text-sm font-semibold">Join Community</a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Ashoka Chakra ---------- */
function AshokaChakra({ size = 320 }: { size?: number }) {
  const spokes = Array.from({ length: 24 });
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className="chakra-spin drop-shadow-[0_0_30px_rgba(27,42,91,0.4)]">
      <defs>
        <radialGradient id="chakraGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e8edf7" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="url(#chakraGlow)" />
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

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container mx-auto px-4 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider">
            <Sparkles size={12} className="text-destructive" /> Voice of People · Strategy · Impact
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-[1.05]">
            Empowering Communities Through{" "}
            <span className="text-destructive">Strategy, Innovation & Impact</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            VISTARX Solutions Pvt. Ltd. helps political leaders, businesses, organizations, and communities achieve measurable growth through strategic consulting, digital marketing, public engagement, and innovative communication solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#join" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:opacity-90 transition shadow-lg">
              <Users size={18} /> Join Community
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-md border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition">
              Contact Us
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`} target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#25D366] text-white font-semibold hover:opacity-90 transition shadow-lg">
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[["10K+", "Community"], ["50+", "Campaigns"], ["12", "States"]].map(([n, l]) => (
              <div key={l}>
                <div className="text-2xl sm:text-3xl font-bold text-primary">{n}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center items-center relative">
          {/* Tricolor outer rings */}
          <div className="absolute w-[420px] h-[420px] rounded-full border-2 border-saffron/30 animate-[chakra-spin_60s_linear_infinite]" />
          <div className="absolute w-[470px] h-[470px] rounded-full border border-india-green/30 animate-[chakra-spin_90s_linear_infinite_reverse]" />
          <div className="tricolor-glow">
            <div className="rounded-full bg-white p-6 sm:p-8 relative">
              <AshokaChakra size={300} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="py-20 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Who We Are</h2>
          <div className="w-16 h-1 bg-destructive mt-3" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            VISTARX Solutions Pvt. Ltd. is a strategic consulting, marketing, and community engagement organization dedicated to helping political leaders, businesses, startups, institutions, and social organizations achieve meaningful impact through innovative communication, branding, governance support, and public engagement initiatives.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our expertise combines political consulting, business growth strategy, digital transformation, public relations, and community development to create sustainable success.
          </p>
          <ul className="mt-6 space-y-2">
            {["Independent, non-partisan strategic counsel", "Data-first decision making", "Ethical, transparent operations"].map(t => (
              <li key={t} className="flex gap-2 items-start text-sm"><CheckCircle2 className="text-destructive mt-0.5 shrink-0" size={18} /> {t}</li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: ShieldCheck, t: "Mission", d: "Empower leaders & communities with strategy that wins." },
            { icon: Target, t: "Vision", d: "A more informed, engaged, and empowered India." },
            { icon: Users, t: "Values", d: "Integrity, innovation, and lasting impact." },
            { icon: BarChart3, t: "Approach", d: "Research-led, tech-enabled, ground-tested." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="p-6 rounded-xl border border-border bg-card hover:shadow-lg hover:-translate-y-1 transition-all">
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

/* ---------- Services ---------- */
function Services() {
  const items = [
    { icon: Vote, t: "Political Campaign Management",
      d: "End-to-end campaign management — voter engagement, constituency outreach, grassroots communication, booth-level management, volunteer coordination, election awareness, and political branding that helps leaders connect with the public." },
    { icon: Megaphone, t: "Digital Marketing & Political Branding",
      d: "Powerful digital campaigns: social media, targeted ads, content & creatives, WhatsApp promotions, audience engagement and reputation management to build strong online visibility and public trust." },
    { icon: Briefcase, t: "Business Consultancy & Growth Strategy",
      d: "Strategic planning, business development, customer acquisition, market analysis, and digital transformation for startups, SMEs, and growing organizations." },
    { icon: Newspaper, t: "Public Relations & Corporate Communication",
      d: "Stakeholder engagement, media outreach, reputation management, crisis communication, press releases and public engagement programs that build credibility." },
    { icon: Calendar, t: "Event Management & Public Engagement",
      d: "Public awareness campaigns, leadership programs, youth initiatives, cultural and corporate events — planned and executed with precision and impact." },
    { icon: HeartHandshake, t: "Community Development & Social Impact",
      d: "Civic awareness, youth empowerment, educational outreach, environmental sustainability and volunteer programs that create measurable societal impact." },
  ];
  return (
    <section id="services" className="py-20 relative" style={{ background: "var(--gradient-navy)" }}>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Our Services</h2>
          <div className="w-16 h-1 bg-destructive mt-3 mx-auto" />
          <p className="mt-4 text-white/80">A complete suite of consulting, marketing & community engagement services — delivered with precision.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="group p-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-lg bg-destructive flex items-center justify-center text-destructive-foreground group-hover:scale-110 transition">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 font-bold text-white text-lg">{t}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{d}</p>
              <a href="#join" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-saffron uppercase tracking-wider hover:gap-2 transition-all">
                Learn more →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Vision & Mission ---------- */
function VisionMission() {
  return (
    <section id="vision" className="py-20 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Vision & Mission</h2>
          <div className="w-16 h-1 bg-destructive mt-3 mx-auto" />
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-primary to-[#2a3d7a] text-white shadow-xl">
            <Target size={36} className="text-saffron" />
            <h3 className="mt-4 text-2xl font-bold">Our Vision</h3>
            <p className="mt-3 text-white/85 leading-relaxed">
              To become India's most trusted consulting, marketing, and community engagement organization by empowering leaders, businesses, and communities through innovation, strategy, and meaningful impact.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white border border-border shadow-xl">
            <ShieldCheck size={36} className="text-destructive" />
            <h3 className="mt-4 text-2xl font-bold text-primary">Our Mission</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              To bridge governance, communities, organizations, and technology through practical solutions that promote awareness, growth, collaboration, and sustainable development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Impact counters ---------- */
function useCountUp(target: number, duration = 2000) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setVal(Math.floor(p * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);
  return { val, ref };
}

function Counter({ target, suffix = "+", label }: { target: number; suffix?: string; label: string }) {
  const { val, ref } = useCountUp(target);
  return (
    <div ref={ref} className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20">
      <div className="text-4xl sm:text-5xl font-bold text-white drop-shadow-[0_0_20px_rgba(255,153,51,0.5)]">
        {val.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-sm uppercase tracking-wider text-white/80">{label}</div>
    </div>
  );
}

function Impact() {
  return (
    <section className="py-20 relative" style={{ background: "linear-gradient(135deg, #1B2A5B 0%, #C8102E 100%)" }}>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Our Impact</h2>
          <div className="w-16 h-1 bg-saffron mt-3 mx-auto" />
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5 max-w-5xl mx-auto">
          <Counter target={10000} label="Community Members" />
          <Counter target={5000000} label="Campaign Reach" />
          <Counter target={120} label="Business Clients" />
          <Counter target={45} label="Cities Connected" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Why Us ---------- */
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
    <section id="why" className="py-20 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Why Choose VISTARX</h2>
          <div className="w-16 h-1 bg-destructive mt-3 mx-auto" />
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {points.map(p => (
            <div key={p} className="flex items-start gap-3 p-5 rounded-lg border border-border bg-card hover:border-destructive hover:shadow-md transition">
              <CheckCircle2 className="text-destructive shrink-0 mt-0.5" />
              <p className="text-foreground">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Join Us Form ---------- */
function JoinUs() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries()) as Record<string, string>;
    setStatus("submitting");

    const emailReq = fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...payload,
        _subject: "Connected Client Via Join Community Form",
        _cc: "praveengoudru25@gmail.com",
        _template: "table",
        submitted_at: new Date().toLocaleString(),
      }),
    });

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
        const userMsg = encodeURIComponent(
          `Hello VISTARX Solutions, I would like to join the community.\n\nName: ${payload.name ?? ""}\nPhone: ${payload.phone ?? ""}\nEmail: ${payload.email ?? ""}\nLocation: ${payload.location ?? ""}`
        );
        setTimeout(() => {
          window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${userMsg}`, "_blank");
        }, 600);
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="join" className="py-20 bg-secondary/60 backdrop-blur-sm">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Join Our Community</h2>
          <div className="w-16 h-1 bg-destructive mt-3" />
          <p className="mt-6 text-muted-foreground">
            Whether you're a candidate, party functionary, business leader, volunteer, or citizen — partner with VISTARX to shape India's future.
          </p>
          <div className="mt-8 space-y-4">
            {[
              ["For Leaders & Candidates", "Personalized strategy, branding & campaign management."],
              ["For Businesses", "Growth consulting, marketing, and digital transformation."],
              ["For Citizens & Volunteers", "Be part of community-driven impact initiatives."],
            ].map(([t, d]) => (
              <div key={t} className="p-4 rounded-lg bg-white border border-border hover:shadow-md transition">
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
            <Field label="Phone Number" name="phone" type="tel" required />
            <Field label="Email" name="email" type="email" required className="sm:col-span-2" />
            <Field label="Location" name="location" className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1">Message</label>
              <textarea name="message" rows={4} className="w-full px-3 py-2 rounded-md border border-input bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Tell us about your goals…" />
            </div>
          </div>
          <button type="submit" disabled={status === "submitting"} className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-destructive text-destructive-foreground font-semibold hover:opacity-90 transition disabled:opacity-60">
            {status === "submitting" ? "Sending…" : (<><Send size={16} /> Submit & Continue on WhatsApp</>)}
          </button>
          {status === "success" && (
            <p className="mt-3 text-sm text-green-700 font-medium">Thank you! Opening WhatsApp to continue the conversation…</p>
          )}
          {status === "error" && (
            <p className="mt-3 text-sm text-destructive font-medium">Something went wrong. Please try again or WhatsApp us directly.</p>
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

/* ---------- Contact ---------- */
function Contact() {
  const address = "#80, Yarandanahalli, Near TuguTec Gate, Bommasandra Industrial Layout, Electronic City, Bengaluru, Karnataka – 560099";
  const mapsQuery = encodeURIComponent(address);
  return (
    <section id="contact" className="py-20 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <img src={LOGO} alt="VISTARX" className="h-16 w-auto mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">Contact Us</h2>
          <div className="w-16 h-1 bg-destructive mt-3 mx-auto" />
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {[
            { icon: Phone, t: "Call", d: "+91 86180 97974", href: "tel:+918618097974" },
            { icon: Mail, t: "Email", d: "praveengoudru25@gmail.com", href: "mailto:praveengoudru25@gmail.com" },
            { icon: MessageCircle, t: "WhatsApp", d: "Chat with us", href: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}` },
            { icon: MapPin, t: "Visit", d: "Bengaluru, India", href: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}` },
          ].map(({ icon: Icon, t, d, href }) => (
            <a key={t} href={href} target="_blank" rel="noreferrer" className="p-6 rounded-xl border border-border bg-card text-center hover:shadow-lg hover:border-destructive hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-full bg-primary mx-auto flex items-center justify-center text-primary-foreground">
                <Icon size={22} />
              </div>
              <div className="mt-3 font-bold text-primary">{t}</div>
              <div className="text-sm text-muted-foreground mt-1 break-words">{d}</div>
            </a>
          ))}
        </div>
        <div className="mt-10 max-w-5xl mx-auto grid lg:grid-cols-2 gap-6 items-stretch">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <div className="flex items-start gap-3">
              <MapPin className="text-destructive shrink-0 mt-1" />
              <div>
                <div className="font-bold text-primary">Head Office</div>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{address}</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border min-h-[260px]">
            <iframe
              title="VISTARX Solutions Location"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="w-full h-full min-h-[260px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 relative">
      <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={LOGO} alt="VISTARX" className="h-12 w-auto bg-white rounded-md p-1" />
            <div>
              <div className="font-bold text-lg">VISTARX SOLUTIONS PVT. LTD.</div>
              <div className="text-xs text-saffron font-semibold tracking-widest">VOICE OF PEOPLE</div>
            </div>
          </div>
          <p className="text-sm text-white/70 mt-4 max-w-md">
            Premium political consulting, marketing, and community engagement firm — empowering leaders, businesses, and communities across India.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-2">Quick Links</div>
          <ul className="space-y-1 text-sm text-white/80">
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#vision" className="hover:text-white">Vision & Mission</a></li>
            <li><a href="#join" className="hover:text-white">Join Community</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Reach Us</div>
          <ul className="space-y-1 text-sm text-white/80">
            <li>+91 86180 97974</li>
            <li>praveengoudru25@gmail.com</li>
            <li>vistarxsolutions@gmail.com</li>
            <li className="text-white/60 text-xs mt-2">Electronic City, Bengaluru – 560099</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
        <div>© {new Date().getFullYear()} VISTARX SOLUTIONS PVT. LTD. All rights reserved.</div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-saffron inline-block" />
          <span className="w-2 h-2 rounded-full bg-white inline-block" />
          <span className="w-2 h-2 rounded-full bg-india-green inline-block" />
          <span className="ml-2">Proudly Indian</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- WhatsApp float ---------- */
function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform animate-pulse"
    >
      <MessageCircle size={26} />
    </a>
  );
}

/* ---------- AI Assistant (simple FAQ bot) ---------- */
type Msg = { role: "user" | "bot"; text: string };
const QUICK = [
  { q: "What services do you offer?", a: "We offer Political Campaign Management, Digital Marketing & Branding, Business Consultancy, Public Relations, Event Management, and Community Development programs." },
  { q: "How do I join the community?", a: "Scroll to the Join Community section and fill in the form — we'll respond within one business day and connect with you on WhatsApp." },
  { q: "How can I contact VISTARX?", a: "Call +91 86180 97974, email vistarxsolutions@gmail.com, or visit us at Bommasandra Industrial Layout, Electronic City, Bengaluru – 560099." },
  { q: "Do you work outside India?", a: "Our primary focus is Indian political and business consulting, but we collaborate on select international engagements. Contact us to discuss." },
];

function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hi! I'm the VISTARX AI Assistant. How can I help you today?" },
  ]);
  function ask(q: string, a: string) {
    setMsgs(m => [...m, { role: "user", text: q }, { role: "bot", text: a }]);
  }
  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="AI Assistant"
        className="fixed bottom-5 left-5 z-40 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
      >
        {open ? <X size={24} /> : <Bot size={26} />}
      </button>
      {open && (
        <div className="fixed bottom-24 left-5 z-40 w-[320px] max-w-[calc(100vw-2.5rem)] bg-white rounded-2xl shadow-2xl border border-border overflow-hidden animate-fade-up">
          <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center gap-2">
            <Bot size={20} />
            <div>
              <div className="font-bold text-sm">VISTARX AI Assistant</div>
              <div className="text-[10px] text-white/70">Online · Voice of People</div>
            </div>
          </div>
          <div className="p-3 max-h-[280px] overflow-y-auto space-y-2 bg-secondary/30">
            {msgs.map((m, i) => (
              <div key={i} className={`text-sm px-3 py-2 rounded-lg max-w-[85%] ${m.role === "bot" ? "bg-white border border-border text-foreground" : "bg-primary text-primary-foreground ml-auto"}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-border bg-white space-y-1.5">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Quick questions</div>
            {QUICK.map(({ q, a }) => (
              <button key={q} onClick={() => ask(q, a)} className="block w-full text-left text-xs px-3 py-2 rounded-md bg-secondary hover:bg-primary hover:text-primary-foreground transition">
                {q}
              </button>
            ))}
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`} target="_blank" rel="noreferrer" className="block w-full text-center text-xs px-3 py-2 rounded-md bg-[#25D366] text-white font-semibold mt-2">
              Chat on WhatsApp →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
