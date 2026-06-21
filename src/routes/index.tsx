import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Menu, X, Phone, Mail, MapPin, Target, Megaphone, BarChart3, Users,
  Vote, Newspaper, ShieldCheck, CheckCircle2, Briefcase, Calendar, HeartHandshake, Bot, Send, Sparkles,
} from "lucide-react";
import logoAsset from "@/assets/vistarx-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VISTARX SOLUTIONS PVT. LTD. — Voice of People" },
      { name: "description", content: "VISTARX Solutions — premium consulting, political strategy, marketing & community engagement. Luxury corporate experience built on trust and results." },
      { property: "og:title", content: "VISTARX SOLUTIONS PVT. LTD. — Voice of People" },
      { property: "og:description", content: "Premium consulting, political strategy, marketing & community engagement." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://spark-forms-sheets.lovable.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://spark-forms-sheets.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "VISTARX Solutions Pvt. Ltd.",
          url: "https://spark-forms-sheets.lovable.app",
          telephone: "+91 73490 14661",
          email: "vistarxsolutions@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Home,
});

/* Join Us form posts directly to FormSubmit (no backend, no keys).
   First submission triggers a one-time activation email from FormSubmit
   to the inbox below — click the confirm link once and the endpoint
   is live forever. */
const NOTIFY_EMAIL  = "praveengoudru25@gmail.com";
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${NOTIFY_EMAIL}`;

const PUBLIC_EMAIL  = "vistarxsolutions@gmail.com";
const PHONE         = "+91 73490 14661";
const PHONE_TEL     = "+917349014661";

const LOGO = logoAsset.url;

function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <AnimatedBackground />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <VisionMission />
        <Impact />
        <WhyUs />
        <JoinUs />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}

/* ---------- Animated luxury background ---------- */
function AnimatedBackground() {
  const particles = Array.from({ length: 18 }).map((_, i) => ({
    left: `${(i * 7.3) % 100}%`,
    top: `${(i * 11.7) % 100}%`,
    delay: `${(i * 0.7) % 9}s`,
    duration: `${9 + (i % 6)}s`,
    size: 3 + (i % 4),
  }));
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden" style={{ background: "var(--gradient-luxury)" }}>
      <div className="mesh mesh-gold" />
      <div className="mesh mesh-ivory" />
      <div className="mesh mesh-grey" />
      <div className="mesh mesh-saffron" />
      <div className="mesh mesh-green" />
      {particles.map((p, i) => (
        <span key={i} className="particle"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: p.delay, animationDuration: p.duration }} />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(250,250,248,0.85)_100%)]" />
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#vision", label: "Vision" },
    { href: "#why", label: "Why Us" },
    { href: "#join", label: "Join" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/85 backdrop-blur-xl border-b border-[color:var(--border)] shadow-[0_4px_24px_-12px_rgba(26,26,26,0.18)]" : "bg-white/30 backdrop-blur-md border-b border-transparent"}`}>
      <div className={`container mx-auto px-4 sm:px-8 flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16 sm:h-20" : "h-20 sm:h-28"}`}>
        <a href="#top" className="flex items-center gap-3 sm:gap-4">
          <img src={LOGO} alt="VISTARX Solutions Pvt. Ltd."
               className={`w-auto transition-all duration-500 drop-shadow-[0_2px_8px_rgba(200,169,107,0.25)] ${scrolled ? "h-10 sm:h-12" : "h-14 sm:h-20"}`} />
          <div className="leading-tight hidden sm:block">
            <div className={`font-semibold text-foreground tracking-wide transition-all ${scrolled ? "text-sm" : "text-base lg:text-lg"}`}>VISTARX SOLUTIONS</div>
            <div className="text-[10px] text-[color:var(--gold)] tracking-[0.28em] font-semibold uppercase mt-0.5">Voice of People</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/75 hover:text-[color:var(--gold)] transition-colors">{l.label}</a>
          ))}
          <a href="#join" className="inline-flex items-center px-6 py-2.5 rounded-full bg-foreground text-[color:var(--primary-foreground)] text-sm font-medium hover:bg-[color:var(--charcoal)] transition shadow-sm">
            Get in touch
          </a>
        </nav>
        <button className="lg:hidden p-2 -mr-2 tap" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-[color:var(--border)] bg-white/95 backdrop-blur-xl animate-fade-up">
          <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                 className="text-base font-medium py-3 px-2 rounded-lg hover:bg-[color:var(--secondary)] transition">{l.label}</a>
            ))}
            <a href="#join" onClick={() => setOpen(false)}
               className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-foreground text-[color:var(--primary-foreground)] text-sm font-medium">
              Get in touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Ashoka Chakra — premium futuristic, multi-ring + tri-color glow ---------- */
function AshokaChakra() {
  const spokes = Array.from({ length: 24 });
  const outerSpokes = Array.from({ length: 48 });
  const ticks = Array.from({ length: 72 });
  return (
    <div className="relative w-full h-full">
      {/* Tri-color glow halos (saffron / ivory / green) */}
      <div aria-hidden className="absolute inset-0 rounded-full chakra-glow"
           style={{ background: "radial-gradient(circle, rgba(255,153,51,0.28) 0%, transparent 55%)" }} />
      <div aria-hidden className="absolute inset-[8%] rounded-full chakra-glow"
           style={{ background: "radial-gradient(circle, rgba(255,255,255,0.55) 0%, transparent 60%)", animationDelay: "-2s" }} />
      <div aria-hidden className="absolute inset-[4%] rounded-full chakra-glow"
           style={{ background: "radial-gradient(circle, rgba(19,136,8,0.22) 0%, transparent 60%)", animationDelay: "-3.5s" }} />

      {/* Outer-most thin tick ring — futuristic HUD feel */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 chakra-spin-slow" aria-hidden>
        <circle cx="100" cy="100" r="99" fill="none" stroke="rgba(200,169,107,0.35)" strokeWidth="0.4" />
        {ticks.map((_, i) => {
          const a = (i * 360) / 72;
          const long = i % 6 === 0;
          return (
            <line key={i} x1="100" y1={long ? 92 : 95} x2="100" y2="99"
              stroke="rgba(200,169,107,0.8)" strokeWidth={long ? 1.2 : 0.6}
              transform={`rotate(${a} 100 100)`} strokeLinecap="round" />
          );
        })}
      </svg>

      {/* Counter-rotating fine ring with 48 micro-spokes */}
      <svg viewBox="0 0 200 200" className="absolute inset-[6%] chakra-spin-rev" aria-hidden>
        <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(255,153,51,0.35)" strokeWidth="0.6" />
        {outerSpokes.map((_, i) => {
          const a = (i * 360) / 48;
          return (
            <line key={i} x1="100" y1="6" x2="100" y2="14"
              stroke="rgba(200,169,107,0.55)" strokeWidth="0.8"
              transform={`rotate(${a} 100 100)`} strokeLinecap="round" />
          );
        })}
      </svg>

      {/* Dashed accent ring — fast */}
      <svg viewBox="0 0 200 200" className="absolute inset-[12%] chakra-spin-fast" aria-hidden>
        <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(19,136,8,0.45)"
          strokeWidth="0.8" strokeDasharray="2 6" />
      </svg>

      {/* Main Chakra — 24-spoke gold wheel */}
      <svg viewBox="0 0 200 200" className="absolute inset-[10%] chakra-spin drop-shadow-[0_8px_24px_rgba(200,169,107,0.35)]" aria-hidden>
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F0DCA8" />
            <stop offset="50%" stopColor="#C8A96B" />
            <stop offset="100%" stopColor="#9F8048" />
          </linearGradient>
          <radialGradient id="hubGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4D6" />
            <stop offset="100%" stopColor="#C8A96B" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="92" fill="none" stroke="url(#goldGrad)" strokeWidth="3" />
        <circle cx="100" cy="100" r="86" fill="none" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.5" />
        <circle cx="100" cy="100" r="14" fill="none" stroke="url(#goldGrad)" strokeWidth="2" />
        <circle cx="100" cy="100" r="5" fill="url(#hubGrad)" />
        {spokes.map((_, i) => {
          const a = (i * 360) / 24;
          return (
            <line key={i} x1="100" y1="14" x2="100" y2="86"
              stroke="url(#goldGrad)" strokeWidth="1.6" strokeLinecap="round"
              transform={`rotate(${a} 100 100)`} />
          );
        })}
      </svg>

      {/* Orbit particles — saffron, white, green */}
      <span aria-hidden className="orbit-dot" style={{ ["--orbit-r" as any]: "46%", animationDuration: "14s", background: "#FF9933", boxShadow: "0 0 12px #FF9933" }} />
      <span aria-hidden className="orbit-dot" style={{ ["--orbit-r" as any]: "52%", animationDuration: "22s", animationDirection: "reverse", background: "#FFFFFF", boxShadow: "0 0 14px rgba(255,255,255,0.9)" }} />
      <span aria-hidden className="orbit-dot" style={{ ["--orbit-r" as any]: "40%", animationDuration: "10s", background: "#138808", boxShadow: "0 0 10px #138808" }} />
      <span aria-hidden className="orbit-dot" style={{ ["--orbit-r" as any]: "48%", animationDuration: "18s", animationDelay: "-4s", background: "#C8A96B", boxShadow: "0 0 12px #C8A96B" }} />
    </div>
  );
}


/* ---------- Typewriter (single sentence, loops) ---------- */
function Typewriter({ text: full, className = "" }: { text: string; className?: string }) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "hold" | "deleting">("typing");

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (text.length < full.length) t = setTimeout(() => setText(full.slice(0, text.length + 1)), 75);
      else t = setTimeout(() => setPhase("hold"), 2200);
    } else if (phase === "hold") {
      t = setTimeout(() => setPhase("deleting"), 1600);
    } else {
      if (text.length > 0) t = setTimeout(() => setText(full.slice(0, text.length - 1)), 35);
      else { setPhase("typing"); }
    }
    return () => clearTimeout(t);
  }, [text, phase, full]);

  return (
    <span className={className}>
      <span className="gold-shimmer">{text}</span>
      <span className="inline-block w-[3px] h-[0.9em] align-middle ml-1 bg-[color:var(--gold)] animate-[blink_1s_steps(2)_infinite]" />
    </span>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-20 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-[11px] font-semibold text-foreground/80 uppercase tracking-[0.2em]">
            <Sparkles size={12} className="text-[color:var(--gold)]" /> Voice of People
          </span>
          <h1 aria-label="VISTARX — Political Consulting and Strategic Marketing" className="mt-5 text-[2.2rem] leading-[1.1] sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground tracking-tight min-h-[4.4em] sm:min-h-[2.6em] lg:min-h-[2.4em]">
            <span className="sr-only">VISTARX — Political Consulting and Strategic Marketing. </span>
            <Typewriter text="Strategy. Influence. Lasting Impact." />
          </h1>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
            VISTARX Solutions Pvt. Ltd. is a premium consulting partner to political leaders, enterprises and communities — pairing rigorous research with elegant execution.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start">
            <a href="#join" className="tap inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-foreground text-[color:var(--primary-foreground)] font-medium hover:bg-[color:var(--charcoal)] transition shadow-[var(--shadow-luxury)]">
              <Users size={18} /> Join the Community
            </a>
            <a href="#contact" className="tap inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-foreground/20 text-foreground font-medium hover:border-foreground/60 hover:bg-white/40 transition">
              Speak to our team
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 max-w-md mx-auto lg:mx-0">
            {[["10K+", "Community"], ["50+", "Campaigns"], ["12", "States"]].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">{n}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-[0.18em] mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center items-center relative animate-fade-up">
          <div className="absolute w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[420px] lg:h-[420px] rounded-full"
               style={{ background: "radial-gradient(circle, rgba(214,184,122,0.28) 0%, rgba(250,250,248,0) 70%)" }} />
          <div className="relative w-[230px] h-[230px] sm:w-[300px] sm:h-[300px] lg:w-[360px] lg:h-[360px]">
            <AshokaChakra />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="py-10 sm:py-14 relative">
      <div className="container mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <Eyebrow>Who We Are</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">A trusted partner for India's leaders.</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            VISTARX Solutions Pvt. Ltd. delivers strategic consulting, marketing and community engagement for political leaders, businesses, institutions and social organizations — combining research, technology and refined craft.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our work spans campaign strategy, business growth, digital transformation, public relations and community development — built on integrity and a relentless standard of quality.
          </p>
          <ul className="mt-6 space-y-3">
            {["Independent, non-partisan strategic counsel", "Data-first decision making", "Ethical, transparent, accountable"].map(t => (
              <li key={t} className="flex gap-3 items-start text-sm text-foreground/80">
                <CheckCircle2 className="text-[color:var(--gold)] mt-0.5 shrink-0" size={18} /> {t}
              </li>
            ))}
          </ul>
          <ReadMore>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Founded with a singular ambition — to elevate the standard of political and corporate consulting in India — VISTARX brings together strategists, researchers, technologists and creative directors under one disciplined roof.</p>
              <p>We invest in long-term relationships rather than transactional engagements. Every mandate is led by senior partners, supported by domain analysts and grounded in primary field research, ensuring counsel that is both rigorous and field-ready.</p>
              <p>From Tier-1 metros to constituency-level outreach, our teams have shaped narratives, won mandates and built enduring brands — quietly, ethically and with measurable outcomes.</p>
            </div>
          </ReadMore>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {[
            { icon: ShieldCheck, t: "Mission", d: "Empower leaders & communities with strategy that wins." },
            { icon: Target,      t: "Vision",  d: "A more informed, engaged and empowered India." },
            { icon: Users,       t: "Values",  d: "Integrity, innovation, lasting impact." },
            { icon: BarChart3,   t: "Approach",d: "Research-led, tech-enabled, ground-tested." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="p-5 sm:p-6 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur hover:shadow-[var(--shadow-luxury)] hover:-translate-y-1 transition-all duration-500">
              <Icon className="text-[color:var(--gold)]" size={26} strokeWidth={1.6} />
              <h3 className="mt-3 font-semibold text-foreground">{t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 uppercase tracking-[0.28em] font-semibold text-base text-[color:var(--gold)]">
      <span className="w-6 h-px bg-[color:var(--gold)]" /> {children}
    </div>
  );
}

/* ---------- ReadMore (smooth expand) ---------- */
function ReadMore({ children, labelMore = "Read more", labelLess = "Show less" }: { children: React.ReactNode; labelMore?: string; labelLess?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4">
      <div
        className="grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <div className="pt-2">{children}</div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="tap mt-4 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[color:var(--gold)] hover:text-foreground transition-colors group"
        aria-expanded={open}
      >
        <span>{open ? labelLess : labelMore}</span>
        <span className={`inline-block w-6 h-px bg-[color:var(--gold)] transition-transform duration-500 ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}

/* ---------- Services (light luxury) ---------- */
function Services() {
  const items = [
    { icon: Vote,          t: "Political Campaign Management",  d: "End-to-end management — voter engagement, constituency outreach, booth-level coordination, volunteer programs and political branding." },
    { icon: Megaphone,     t: "Digital Marketing & Branding",   d: "Social media, targeted advertising, premium content, audience engagement and reputation management for trust and visibility." },
    { icon: Briefcase,     t: "Business & Growth Consulting",   d: "Strategic planning, business development, market analysis and digital transformation for startups, SMEs and enterprises." },
    { icon: Newspaper,     t: "Public Relations",                d: "Stakeholder engagement, media outreach, crisis communication, press releases and credibility programs." },
    { icon: Calendar,      t: "Event & Public Engagement",       d: "Awareness campaigns, leadership programs, youth initiatives, cultural and corporate events — planned with precision." },
    { icon: HeartHandshake,t: "Community & Social Impact",       d: "Civic awareness, youth empowerment, education outreach, sustainability and volunteer programs with measurable impact." },
  ];
  return (
    <section id="services" className="py-10 sm:py-14 relative" style={{ background: "linear-gradient(180deg,#F5F4F0 0%, #FAFAF8 100%)" }}>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Premium services, end-to-end.</h2>
          <p className="mt-3 text-muted-foreground">A complete suite of consulting, marketing and engagement — delivered with discipline.</p>
        </div>
        <div className="mt-8 sm:mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="group p-6 sm:p-7 rounded-2xl bg-white/80 backdrop-blur border border-[color:var(--border)] hover:border-[color:var(--gold)] hover:shadow-[var(--shadow-luxury)] hover:-translate-y-1 transition-all duration-500">
              <div className="w-11 h-11 rounded-xl border border-[color:var(--gold)]/50 flex items-center justify-center text-[color:var(--gold)] group-hover:scale-110 transition">
                <Icon size={20} strokeWidth={1.6} />
              </div>
              <h3 className="mt-4 font-semibold text-foreground text-lg">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <ReadMore labelMore="Explore the full capability stack" labelLess="Collapse capabilities">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 text-left">
              {[
                ["Research & Polling", "Constituency mapping, opinion polls, sentiment tracking and segmentation studies that ground every decision in evidence."],
                ["Creative Studio", "In-house film, photography, design and copy — crafted for premium narratives across press, screen and social."],
                ["War Room & Analytics", "Real-time dashboards, rapid response cells and influence monitoring during high-stakes cycles."],
                ["Digital Performance", "Programmatic, paid social, micro-targeted creative and conversion-first funnels for measurable reach."],
                ["Reputation Management", "Crisis playbooks, narrative correction, executive positioning and long-form thought leadership."],
                ["Field Operations", "Booth-level mobilization, volunteer training, door-to-door programs and event execution at scale."],
              ].map(([t, d]) => (
                <div key={t} className="p-5 rounded-2xl bg-white/70 backdrop-blur border border-[color:var(--border)]">
                  <div className="font-semibold text-foreground">{t}</div>
                  <div className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{d}</div>
                </div>
              ))}
            </div>
          </ReadMore>
        </div>
      </div>
    </section>
  );
}

/* ---------- Vision & Mission (light) ---------- */
function VisionMission() {
  return (
    <section id="vision" className="py-10 sm:py-14">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Purpose</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Vision & Mission</h2>
        </div>
        <div className="mt-8 sm:mt-10 grid md:grid-cols-2 gap-4 sm:gap-5 max-w-5xl mx-auto">
          <div className="p-7 sm:p-9 rounded-3xl bg-white/80 backdrop-blur border border-[color:var(--gold)]/40 shadow-[var(--shadow-luxury)] relative overflow-hidden">
            <div aria-hidden className="absolute -top-16 -right-16 w-48 h-48 rounded-full" style={{ background: "radial-gradient(circle, rgba(214,184,122,0.35) 0%, transparent 70%)" }} />
            <Target size={30} className="text-[color:var(--gold)]" strokeWidth={1.6} />
            <h3 className="mt-4 text-2xl font-semibold text-foreground">Our Vision</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              To become India's most trusted consulting, marketing and community engagement organization — empowering leaders, businesses and citizens through innovation, strategy and meaningful impact.
            </p>
          </div>
          <div className="p-7 sm:p-9 rounded-3xl bg-[color:var(--ivory)] border border-[color:var(--border)] shadow-[var(--shadow-luxury)]">
            <ShieldCheck size={30} className="text-[color:var(--gold)]" strokeWidth={1.6} />
            <h3 className="mt-4 text-2xl font-semibold text-foreground">Our Mission</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              To bridge governance, communities, organizations and technology through practical solutions that promote awareness, growth, collaboration and sustainable development.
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
    <div ref={ref} className="text-center p-5 sm:p-7 rounded-2xl bg-white/70 backdrop-blur border border-[color:var(--border)]">
      <div className="text-2xl sm:text-3xl lg:text-5xl font-semibold tracking-tight gold-shimmer">
        {val.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-[9px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
    </div>
  );
}

function Impact() {
  return (
    <section className="py-10 sm:py-14 relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>By the Numbers</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Our Impact</h2>
        </div>
        <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 max-w-5xl mx-auto">
          <Counter target={10000}   label="Community Members" />
          <Counter target={5000000} label="Campaign Reach" />
          <Counter target={120}     label="Business Clients" />
          <Counter target={45}      label="Cities Connected" />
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
    <section id="why" className="py-10 sm:py-14">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Why VISTARX</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Built for outcomes that endure.</h2>
        </div>
        <div className="mt-8 sm:mt-10 grid md:grid-cols-2 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {points.map(p => (
            <div key={p} className="flex items-start gap-3 p-5 sm:p-6 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur hover:border-[color:var(--gold)] hover:shadow-[var(--shadow-luxury)] transition-all duration-500">
              <CheckCircle2 className="text-[color:var(--gold)] shrink-0 mt-0.5" strokeWidth={1.6} />
              <p className="text-foreground/85 text-sm sm:text-base">{p}</p>
            </div>
          ))}
        </div>
        <div className="max-w-4xl mx-auto">
          <ReadMore labelMore="See deeper advantages" labelLess="Hide advantages">
            <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
              {[
                ["Senior-led engagements", "Every mandate is owned by a partner — no junior hand-offs, no template strategies."],
                ["Integrated stack", "Strategy, research, creative, digital and field — under one roof, with one accountable team."],
                ["Speed without compromise", "Battle-tested SOPs let us mobilize war-rooms in 48 hours without losing rigor."],
                ["Discretion by default", "NDAs, segregated workspaces and need-to-know access — confidentiality is a culture, not a clause."],
                ["Outcome-linked partnership", "We align on KPIs upfront and report transparently, cycle after cycle."],
                ["Long-term institutional memory", "Insights, dashboards and learnings stay with you — building compounding advantage over time."],
              ].map(([t, d]) => (
                <div key={t} className="p-5 sm:p-6 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur">
                  <div className="font-semibold text-foreground">{t}</div>
                  <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </ReadMore>
        </div>
      </div>
    </section>
  );
}

/* ---------- Join Us Form (FormSubmit) ---------- */
function JoinUs() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries()) as Record<string, string>;

    // Honeypot — bots fill _gotcha
    if (payload._gotcha) return;

    const name = (payload.name || "").trim();
    const email = (payload.email || "").trim();
    const phone = (payload.phone || "").trim();
    if (!name || !email || !phone) { setStatus("error"); setErrorMsg("Please complete name, email and phone."); return; }
    if (name.length > 100 || email.length > 200 || (payload.message ?? "").length > 1500) {
      setStatus("error"); setErrorMsg("Input too long."); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus("error"); setErrorMsg("Invalid email address."); return; }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "New VISTARX Join Community Submission",
          _template: "table",
          _captcha: "false",
          Name: name,
          Phone: phone,
          Email: email,
          Location: payload.location ?? "",
          Message: payload.message ?? "",
          Submitted: new Date().toLocaleString(),
        }),
      });
      if (res.ok) { setStatus("success"); form.reset(); }
      else { setStatus("error"); setErrorMsg("Could not send right now. Please try again or email us directly."); }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  return (
    <section id="join" className="py-10 sm:py-14">
      <div className="container mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        <div>
          <Eyebrow>Get Involved</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Join our community.</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Whether you're a candidate, business leader, volunteer or citizen — partner with VISTARX to shape India's future.
          </p>
          <div className="mt-6 space-y-3">
            {[
              ["For Leaders & Candidates", "Personalized strategy, branding and campaign management."],
              ["For Businesses", "Growth consulting, marketing and digital transformation."],
              ["For Citizens & Volunteers", "Be part of community-driven impact initiatives."],
            ].map(([t, d]) => (
              <div key={t} className="p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur border border-[color:var(--border)] hover:border-[color:var(--gold)] transition">
                <div className="font-semibold text-foreground">{t}</div>
                <div className="text-sm text-muted-foreground mt-1">{d}</div>
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={onSubmit} className="bg-white/85 backdrop-blur rounded-3xl p-5 sm:p-8 border border-[color:var(--border)] shadow-[var(--shadow-luxury)]">
          <h3 className="text-xl sm:text-2xl font-semibold text-foreground">Connect with us</h3>
          <p className="text-sm text-muted-foreground mt-1">We respond within one business day.</p>
          {/* Honeypot */}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
          <div className="mt-5 grid sm:grid-cols-2 gap-3 sm:gap-4">
            <Field label="Full Name" name="name" required maxLength={100} />
            <Field label="Phone Number" name="phone" type="tel" required maxLength={20} />
            <Field label="Email" name="email" type="email" required maxLength={200} className="sm:col-span-2" />
            <Field label="Location" name="location" maxLength={120} className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
              <textarea name="message" rows={4} maxLength={1500}
                className="w-full px-4 py-3 rounded-xl border border-[color:var(--input)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)] focus:border-transparent transition"
                placeholder="Tell us about your goals…" />
            </div>
          </div>
          <button type="submit" disabled={status === "submitting"}
            className="tap mt-5 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-foreground text-[color:var(--primary-foreground)] font-medium hover:bg-[color:var(--charcoal)] transition disabled:opacity-60 shadow-[var(--shadow-luxury)]">
            {status === "submitting" ? "Sending…" : (<><Send size={16} /> Submit</>)}
          </button>
          {status === "success" && (
            <p className="mt-4 text-sm text-foreground/85 font-medium p-4 rounded-xl bg-[color:var(--ivory)] border border-[color:var(--gold)]/40">
              Thank you for connecting with VISTARX Solutions Pvt. Ltd. Our team will contact you shortly.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm font-medium p-4 rounded-xl bg-[color:var(--secondary)] border border-[color:var(--border)] text-foreground/80">
              {errorMsg || "Something went wrong. Please try again."}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, className = "", maxLength }: { label: string; name: string; type?: string; required?: boolean; className?: string; maxLength?: number }) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-foreground mb-1.5">
        {label}{required && <span className="text-[color:var(--gold)]"> *</span>}
      </label>
      <input name={name} type={type} required={required} maxLength={maxLength}
        className="w-full h-11 px-4 rounded-xl border border-[color:var(--input)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)] focus:border-transparent transition" />
    </div>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const address = "VISTARX Solution Private Limited\nGSTN: 29AAMCV2786K1ZF\n#80, Yarandanahalli, Bommasandra Industrial Area, EC City Bengaluru-560105";
  const mapsQuery = encodeURIComponent(address);
  return (
    <section id="contact" className="py-10 sm:py-14">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <img src={LOGO} alt="VISTARX Solutions logo" className="h-12 sm:h-16 w-auto mx-auto mb-4" />
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Let's begin a conversation.</h2>
        </div>
        <div className="mt-8 sm:mt-10 grid sm:grid-cols-3 gap-3 sm:gap-5 max-w-4xl mx-auto">
          {[
            { icon: Phone, t: "Call",  d: PHONE,        href: `tel:${PHONE_TEL}`, label: `Call ${PHONE}` },
            { icon: Mail,  t: "Email", d: PUBLIC_EMAIL, href: `mailto:${PUBLIC_EMAIL}`, label: `Email ${PUBLIC_EMAIL}` },
            { icon: MapPin,t: "Visit", d: "Bengaluru, India", href: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`, label: "Visit our Bengaluru office" },
          ].map(({ icon: Icon, t, d, href, label }) => (
            <a key={t} href={href} target={t === "Visit" ? "_blank" : undefined} rel="noreferrer" aria-label={label}
              className="tap p-5 sm:p-6 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur text-center hover:shadow-[var(--shadow-luxury)] hover:border-[color:var(--gold)] hover:-translate-y-1 transition-all duration-500">
              <div className="w-12 h-12 rounded-full border border-[color:var(--gold)]/50 mx-auto flex items-center justify-center text-[color:var(--gold)]">
                <Icon size={20} strokeWidth={1.6} />
              </div>
              <div className="mt-3 font-semibold text-foreground">{t}</div>
              <div className="text-sm text-muted-foreground mt-1 break-words">{d}</div>
            </a>
          ))}
        </div>
        <div className="mt-6 max-w-5xl mx-auto grid lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          <div className="p-5 sm:p-8 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur">
            <div className="flex items-start gap-3">
              <MapPin className="text-[color:var(--gold)] shrink-0 mt-1" strokeWidth={1.6} />
              <div>
                <div className="font-semibold text-foreground">Head Office</div>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed whitespace-pre-line">{address}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={`tel:${PHONE_TEL}`} className="tap inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-[color:var(--primary-foreground)] text-sm font-medium">
                    <Phone size={14} /> Call
                  </a>
                  <a href={`mailto:${PUBLIC_EMAIL}`} className="tap inline-flex items-center gap-2 px-4 py-2 rounded-full border border-foreground/20 text-foreground text-sm font-medium hover:border-foreground/60 transition">
                    <Mail size={14} /> Email
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[color:var(--border)] min-h-[240px] sm:min-h-[280px] bg-white/40">
            <iframe
              title="VISTARX Solutions Location"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="w-full h-full min-h-[240px] sm:min-h-[280px]"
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
    <footer className="text-foreground relative border-t border-[color:var(--border)]" style={{ background: "linear-gradient(180deg,#F5F4F0 0%, #EDEAE2 100%)" }}>
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 grid md:grid-cols-4 gap-8 sm:gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={LOGO} alt="VISTARX Solutions logo" className="h-11 w-auto" />
            <div>
              <div className="font-semibold text-base">VISTARX SOLUTIONS PVT. LTD.</div>
              <div className="text-[10px] text-[color:var(--gold)] font-semibold tracking-[0.25em] uppercase">Voice of People</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-4 max-w-md leading-relaxed">
            Premium consulting, political strategy, marketing and community engagement — empowering leaders, businesses and communities across India.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-3 text-xs uppercase tracking-[0.2em] text-[color:var(--gold)]">Explore</div>
          <ul className="space-y-2 text-sm text-foreground/75">
            <li><a href="#about" className="hover:text-foreground transition">About</a></li>
            <li><a href="#services" className="hover:text-foreground transition">Services</a></li>
            <li><a href="#vision" className="hover:text-foreground transition">Vision & Mission</a></li>
            <li><a href="#join" className="hover:text-foreground transition">Join Community</a></li>
            <li><a href="#contact" className="hover:text-foreground transition">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3 text-xs uppercase tracking-[0.2em] text-[color:var(--gold)]">Reach Us</div>
          <ul className="space-y-2 text-sm text-foreground/75">
            <li><a href={`tel:${PHONE_TEL}`} className="hover:text-foreground transition">{PHONE}</a></li>
            <li><a href={`mailto:${PUBLIC_EMAIL}`} className="hover:text-foreground transition break-all">{PUBLIC_EMAIL}</a></li>
            <li className="text-muted-foreground text-xs mt-2 leading-relaxed">#80, Yarandanahalli, Bommasandra Industrial Area, EC City Bengaluru-560105</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[color:var(--border)]">
        <div className="container mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} VISTARX SOLUTIONS PVT. LTD. All rights reserved.</div>
          <div className="tracking-[0.3em] uppercase text-[color:var(--gold)]">Voice of People</div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- AI Assistant ---------- */
type Msg = { role: "user" | "bot"; text: string };
const QUICK = [
  { q: "What services do you offer?", a: "Political Campaign Management, Digital Marketing & Branding, Business Consulting, Public Relations, Event Management and Community Development." },
  { q: "How do I join the community?", a: "Scroll to Join Community and fill the form — our team responds within one business day." },
  { q: "How can I contact VISTARX?", a: `Call ${PHONE} or email ${PUBLIC_EMAIL}. Office: Bommasandra Industrial Layout, Electronic City, Bengaluru – 560099.` },
  { q: "Do you work outside India?", a: "Our primary focus is India, but we collaborate on select international engagements. Contact us to discuss." },
];

function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hello — I'm the VISTARX assistant. How can I help today?" },
  ]);
  function ask(q: string, a: string) {
    setMsgs(m => [...m, { role: "user", text: q }, { role: "bot", text: a }]);
  }
  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
        className="tap fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-foreground text-[color:var(--primary-foreground)] shadow-[var(--shadow-luxury)] flex items-center justify-center hover:scale-105 transition-transform border border-[color:var(--gold)]/40"
      >
        {open ? <X size={22} aria-hidden="true" /> : <Bot size={24} strokeWidth={1.6} aria-hidden="true" />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-5 z-40 w-[340px] max-w-[calc(100vw-2.5rem)] bg-white rounded-2xl shadow-[var(--shadow-luxury)] border border-[color:var(--border)] overflow-hidden animate-fade-up">
          <div className="px-5 py-4 flex items-center gap-3 border-b border-[color:var(--border)] bg-[color:var(--ivory)]">
            <div className="w-9 h-9 rounded-full border border-[color:var(--gold)]/50 flex items-center justify-center text-[color:var(--gold)]">
              <Bot size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="font-semibold text-sm text-foreground">VISTARX Assistant</div>
              <div className="text-[10px] text-[color:var(--gold)] tracking-widest uppercase">Voice of People</div>
            </div>
          </div>
          <div className="p-4 max-h-[300px] overflow-y-auto space-y-2 bg-[color:var(--ivory)]">
            {msgs.map((m, i) => (
              <div key={i} className={`text-sm px-3.5 py-2.5 rounded-2xl max-w-[88%] leading-relaxed ${m.role === "bot" ? "bg-white border border-[color:var(--border)] text-foreground" : "bg-foreground text-[color:var(--primary-foreground)] ml-auto"}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-[color:var(--border)] bg-white space-y-1.5">
            <div className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] px-1">Quick questions</div>
            {QUICK.map(({ q, a }) => (
              <button key={q} onClick={() => ask(q, a)}
                className="block w-full text-left text-xs px-3 py-2.5 rounded-xl bg-[color:var(--secondary)] hover:bg-foreground hover:text-[color:var(--primary-foreground)] transition">
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
