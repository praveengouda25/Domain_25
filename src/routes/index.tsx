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
    ],
  }),
  component: Home,
});

/* ---------- Configuration ----------
   Replace the EmailJS placeholders below with your real IDs from
   https://dashboard.emailjs.com/
   - EMAILJS_PUBLIC_KEY:  Account → API Keys → Public Key
   - EMAILJS_SERVICE_ID:  Email Services → service id
   - EMAILJS_TEMPLATE_ID: Email Templates → template id
   Template variables used: name, phone, email, location, message,
                            submitted_date, submitted_time, to_email, subject
----------------------------------- */
const EMAILJS_PUBLIC_KEY  = "REPLACE_PUBLIC_KEY";
const EMAILJS_SERVICE_ID  = "REPLACE_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "REPLACE_TEMPLATE_ID";

const NOTIFY_EMAIL  = "praveengoudru25@gmail.com";
const PUBLIC_EMAIL  = "vistarxsolutions@gmail.com";
const PHONE         = "+91 73490 14661";
const PHONE_TEL     = "+917349014661";

// SheetDB endpoint — replace with your real https://sheetdb.io/api/v1/XXXX
const SHEETDB_URL = "https://sheetdb.io/api/v1/REPLACE_ME";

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
  // Stable particles
  const particles = Array.from({ length: 14 }).map((_, i) => ({
    left: `${(i * 7.3) % 100}%`,
    top: `${(i * 11.7) % 100}%`,
    delay: `${(i * 0.7) % 9}s`,
    duration: `${8 + (i % 5)}s`,
    size: 3 + (i % 4),
  }));
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden" style={{ background: "var(--gradient-luxury)" }}>
      <div className="mesh mesh-gold" />
      <div className="mesh mesh-ivory" />
      <div className="mesh mesh-grey" />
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
  const links = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#vision", label: "Vision" },
    { href: "#why", label: "Why Us" },
    { href: "#join", label: "Join" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-50 glass border-b border-[color:var(--border)]">
      <div className="container mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={LOGO} alt="VISTARX Solutions Pvt. Ltd." className="h-9 sm:h-10 w-auto" />
          <div className="leading-tight hidden sm:block">
            <div className="font-semibold text-foreground text-[13px] tracking-wide">VISTARX SOLUTIONS</div>
            <div className="text-[9px] text-[color:var(--gold)] tracking-[0.25em] font-semibold uppercase">Voice of People</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-7">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/75 hover:text-foreground transition-colors">{l.label}</a>
          ))}
          <a href="#join" className="inline-flex items-center px-5 py-2.5 rounded-full bg-foreground text-[color:var(--primary-foreground)] text-sm font-medium hover:bg-[color:var(--charcoal)] transition shadow-sm">
            Get in touch
          </a>
        </nav>
        <button className="lg:hidden p-2 -mr-2 tap" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-[color:var(--border)] bg-white/95 backdrop-blur-xl animate-fade-up">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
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

/* ---------- Ashoka Chakra — minimal gold luxury ---------- */
function AshokaChakra({ size = 320 }: { size?: number }) {
  const spokes = Array.from({ length: 24 });
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className="chakra-spin">
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6B87A" />
          <stop offset="50%" stopColor="#C8A96B" />
          <stop offset="100%" stopColor="#A88A4E" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="10" fill="url(#goldGrad)" />
      {spokes.map((_, i) => {
        const angle = (i * 360) / 24;
        return (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <line x1="100" y1="100" x2="100" y2="14" stroke="url(#goldGrad)" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="100" cy="18" r="2.2" fill="url(#goldGrad)" />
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
      <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-[11px] font-semibold text-foreground/80 uppercase tracking-[0.2em]">
            <Sparkles size={12} className="text-[color:var(--gold)]" /> Voice of People
          </span>
          <h1 className="mt-6 text-[2.25rem] leading-[1.1] sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground tracking-tight">
            Strategy.<br />Influence.<br />
            <span className="gold-shimmer">Lasting Impact.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
            VISTARX Solutions Pvt. Ltd. is a premium consulting partner to political leaders, enterprises and communities — pairing rigorous research with elegant execution.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start">
            <a href="#join" className="tap inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-foreground text-[color:var(--primary-foreground)] font-medium hover:bg-[color:var(--charcoal)] transition shadow-[var(--shadow-luxury)]">
              <Users size={18} /> Join the Community
            </a>
            <a href="#contact" className="tap inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-foreground/20 text-foreground font-medium hover:border-foreground/60 hover:bg-white/40 transition">
              Speak to our team
            </a>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
            {[["10K+", "Community"], ["50+", "Campaigns"], ["12", "States"]].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">{n}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-[0.18em] mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center items-center relative animate-fade-up">
          <div className="absolute w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] rounded-full"
               style={{ background: "radial-gradient(circle, rgba(214,184,122,0.25) 0%, rgba(250,250,248,0) 70%)" }} />
          <div className="relative">
            <AshokaChakra size={typeof window !== "undefined" && window.innerWidth < 640 ? 240 : 340} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <Eyebrow>Who We Are</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">A trusted partner for India's leaders.</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            VISTARX Solutions Pvt. Ltd. delivers strategic consulting, marketing and community engagement for political leaders, businesses, institutions and social organizations — combining research, technology and refined craft.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our work spans campaign strategy, business growth, digital transformation, public relations and community development — built on integrity and a relentless standard of quality.
          </p>
          <ul className="mt-8 space-y-3">
            {["Independent, non-partisan strategic counsel", "Data-first decision making", "Ethical, transparent, accountable"].map(t => (
              <li key={t} className="flex gap-3 items-start text-sm text-foreground/80">
                <CheckCircle2 className="text-[color:var(--gold)] mt-0.5 shrink-0" size={18} /> {t}
              </li>
            ))}
          </ul>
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
              <h3 className="mt-4 font-semibold text-foreground">{t}</h3>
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
    <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--gold)] font-semibold">
      <span className="w-6 h-px bg-[color:var(--gold)]" /> {children}
    </div>
  );
}

/* ---------- Services ---------- */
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
    <section id="services" className="py-20 sm:py-28 relative" style={{ background: "var(--gradient-dark)" }}>
      <div className="absolute inset-0 opacity-[0.08]" aria-hidden style={{
        background: "radial-gradient(circle at 20% 20%, #C8A96B 0%, transparent 50%), radial-gradient(circle at 80% 80%, #D6B87A 0%, transparent 50%)"
      }} />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">Premium services, end-to-end.</h2>
          <p className="mt-4 text-white/70">A complete suite of consulting, marketing and engagement — delivered with discipline.</p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="group p-6 sm:p-7 rounded-2xl bg-white/[0.04] backdrop-blur border border-white/10 hover:bg-white/[0.07] hover:border-[color:var(--gold)]/40 hover:-translate-y-1 transition-all duration-500">
              <div className="w-11 h-11 rounded-xl border border-[color:var(--gold)]/40 flex items-center justify-center text-[color:var(--gold)] group-hover:scale-110 transition">
                <Icon size={20} strokeWidth={1.6} />
              </div>
              <h3 className="mt-5 font-semibold text-white text-lg">{t}</h3>
              <p className="mt-2 text-sm text-white/65 leading-relaxed">{d}</p>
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
    <section id="vision" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Purpose</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Vision & Mission</h2>
        </div>
        <div className="mt-14 grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          <div className="p-8 sm:p-10 rounded-3xl text-white shadow-[var(--shadow-luxury)] relative overflow-hidden" style={{ background: "var(--gradient-dark)" }}>
            <Target size={32} className="text-[color:var(--gold)]" strokeWidth={1.6} />
            <h3 className="mt-5 text-2xl font-semibold">Our Vision</h3>
            <p className="mt-3 text-white/80 leading-relaxed">
              To become India's most trusted consulting, marketing and community engagement organization — empowering leaders, businesses and citizens through innovation, strategy and meaningful impact.
            </p>
          </div>
          <div className="p-8 sm:p-10 rounded-3xl bg-white/70 backdrop-blur border border-[color:var(--border)] shadow-[var(--shadow-luxury)]">
            <ShieldCheck size={32} className="text-[color:var(--gold)]" strokeWidth={1.6} />
            <h3 className="mt-5 text-2xl font-semibold text-foreground">Our Mission</h3>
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
    <div ref={ref} className="text-center p-6 sm:p-7 rounded-2xl bg-white/60 backdrop-blur border border-[color:var(--border)]">
      <div className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight gold-shimmer">
        {val.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
    </div>
  );
}

function Impact() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>By the Numbers</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Our Impact</h2>
        </div>
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 max-w-5xl mx-auto">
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
    <section id="why" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Why VISTARX</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Built for outcomes that endure.</h2>
        </div>
        <div className="mt-14 grid md:grid-cols-2 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {points.map(p => (
            <div key={p} className="flex items-start gap-3 p-5 sm:p-6 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur hover:border-[color:var(--gold)] hover:shadow-[var(--shadow-luxury)] transition-all duration-500">
              <CheckCircle2 className="text-[color:var(--gold)] shrink-0 mt-0.5" strokeWidth={1.6} />
              <p className="text-foreground/85 text-sm sm:text-base">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Join Us Form (EmailJS + SheetDB) ---------- */
function JoinUs() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries()) as Record<string, string>;

    // Lightweight validation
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

    const now = new Date();
    const submitted_date = now.toLocaleDateString();
    const submitted_time = now.toLocaleTimeString();

    // 1) EmailJS — send notification email
    const emailReq = fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: {
          to_email: NOTIFY_EMAIL,
          subject: "Connected Client Via Join Community Form",
          name, phone, email,
          location: payload.location ?? "",
          message: payload.message ?? "",
          submitted_date,
          submitted_time,
        },
      }),
    });

    // 2) SheetDB — store in Google Sheet
    const sheetReq = fetch(SHEETDB_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        data: {
          Name: name, Phone: phone, Email: email,
          Location: payload.location ?? "", Message: payload.message ?? "",
          Submitted: `${submitted_date} ${submitted_time}`,
        },
      }),
    }).catch(() => null);

    try {
      const [emailRes] = await Promise.all([emailReq, sheetReq]);
      if (emailRes.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg("Could not send right now. Please try again or email us directly.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  return (
    <section id="join" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <Eyebrow>Get Involved</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Join our community.</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Whether you're a candidate, business leader, volunteer or citizen — partner with VISTARX to shape India's future.
          </p>
          <div className="mt-8 space-y-3">
            {[
              ["For Leaders & Candidates", "Personalized strategy, branding and campaign management."],
              ["For Businesses", "Growth consulting, marketing and digital transformation."],
              ["For Citizens & Volunteers", "Be part of community-driven impact initiatives."],
            ].map(([t, d]) => (
              <div key={t} className="p-5 rounded-2xl bg-white/60 backdrop-blur border border-[color:var(--border)] hover:border-[color:var(--gold)] transition">
                <div className="font-semibold text-foreground">{t}</div>
                <div className="text-sm text-muted-foreground mt-1">{d}</div>
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={onSubmit} className="bg-white/80 backdrop-blur rounded-3xl p-6 sm:p-8 border border-[color:var(--border)] shadow-[var(--shadow-luxury)]">
          <h3 className="text-xl sm:text-2xl font-semibold text-foreground">Connect with us</h3>
          <p className="text-sm text-muted-foreground mt-1">We respond within one business day.</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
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
            className="tap mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-foreground text-[color:var(--primary-foreground)] font-medium hover:bg-[color:var(--charcoal)] transition disabled:opacity-60 shadow-[var(--shadow-luxury)]">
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
  const address = "#80, Yarandanahalli, Near TuguTec Gate, Bommasandra Industrial Layout, Electronic City, Bengaluru, Karnataka – 560099";
  const mapsQuery = encodeURIComponent(address);
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <img src={LOGO} alt="VISTARX" className="h-14 sm:h-16 w-auto mx-auto mb-5" />
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">Let's begin a conversation.</h2>
        </div>
        <div className="mt-14 grid sm:grid-cols-3 gap-4 sm:gap-5 max-w-4xl mx-auto">
          {[
            { icon: Phone, t: "Call",  d: PHONE,        href: `tel:${PHONE_TEL}` },
            { icon: Mail,  t: "Email", d: PUBLIC_EMAIL, href: `mailto:${PUBLIC_EMAIL}` },
            { icon: MapPin,t: "Visit", d: "Bengaluru, India", href: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}` },
          ].map(({ icon: Icon, t, d, href }) => (
            <a key={t} href={href} target={t === "Visit" ? "_blank" : undefined} rel="noreferrer"
              className="tap p-6 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur text-center hover:shadow-[var(--shadow-luxury)] hover:border-[color:var(--gold)] hover:-translate-y-1 transition-all duration-500">
              <div className="w-12 h-12 rounded-full border border-[color:var(--gold)]/40 mx-auto flex items-center justify-center text-[color:var(--gold)]">
                <Icon size={20} strokeWidth={1.6} />
              </div>
              <div className="mt-4 font-semibold text-foreground">{t}</div>
              <div className="text-sm text-muted-foreground mt-1 break-words">{d}</div>
            </a>
          ))}
        </div>
        <div className="mt-8 max-w-5xl mx-auto grid lg:grid-cols-2 gap-5 items-stretch">
          <div className="p-6 sm:p-8 rounded-2xl border border-[color:var(--border)] bg-white/60 backdrop-blur">
            <div className="flex items-start gap-3">
              <MapPin className="text-[color:var(--gold)] shrink-0 mt-1" strokeWidth={1.6} />
              <div>
                <div className="font-semibold text-foreground">Head Office</div>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{address}</p>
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
          <div className="rounded-2xl overflow-hidden border border-[color:var(--border)] min-h-[280px] bg-white/40">
            <iframe
              title="VISTARX Solutions Location"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="w-full h-full min-h-[280px]"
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
    <footer className="text-white relative" style={{ background: "var(--gradient-dark)" }}>
      <div className="container mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={LOGO} alt="VISTARX" className="h-12 w-auto bg-white rounded-lg p-1.5" />
            <div>
              <div className="font-semibold text-base">VISTARX SOLUTIONS PVT. LTD.</div>
              <div className="text-[10px] text-[color:var(--gold)] font-semibold tracking-[0.25em] uppercase">Voice of People</div>
            </div>
          </div>
          <p className="text-sm text-white/65 mt-5 max-w-md leading-relaxed">
            Premium consulting, political strategy, marketing and community engagement — empowering leaders, businesses and communities across India.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-3 text-sm uppercase tracking-wider text-[color:var(--gold)]">Explore</div>
          <ul className="space-y-2 text-sm text-white/75">
            <li><a href="#about" className="hover:text-white transition">About</a></li>
            <li><a href="#services" className="hover:text-white transition">Services</a></li>
            <li><a href="#vision" className="hover:text-white transition">Vision & Mission</a></li>
            <li><a href="#join" className="hover:text-white transition">Join Community</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3 text-sm uppercase tracking-wider text-[color:var(--gold)]">Reach Us</div>
          <ul className="space-y-2 text-sm text-white/75">
            <li><a href={`tel:${PHONE_TEL}`} className="hover:text-white transition">{PHONE}</a></li>
            <li><a href={`mailto:${PUBLIC_EMAIL}`} className="hover:text-white transition break-all">{PUBLIC_EMAIL}</a></li>
            <li className="text-white/55 text-xs mt-2 leading-relaxed">Electronic City, Bengaluru – 560099</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <div>© {new Date().getFullYear()} VISTARX SOLUTIONS PVT. LTD. All rights reserved.</div>
          <div className="tracking-[0.3em] uppercase text-[color:var(--gold)]/80">Voice of People</div>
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
        aria-label="Open assistant"
        className="tap fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-foreground text-[color:var(--primary-foreground)] shadow-[var(--shadow-luxury)] flex items-center justify-center hover:scale-105 transition-transform border border-[color:var(--gold)]/40"
      >
        {open ? <X size={22} /> : <Bot size={24} strokeWidth={1.6} />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-5 z-40 w-[340px] max-w-[calc(100vw-2.5rem)] bg-white rounded-2xl shadow-[var(--shadow-luxury)] border border-[color:var(--border)] overflow-hidden animate-fade-up">
          <div className="px-5 py-4 flex items-center gap-3 border-b border-[color:var(--border)]" style={{ background: "var(--gradient-dark)" }}>
            <div className="w-9 h-9 rounded-full border border-[color:var(--gold)]/50 flex items-center justify-center text-[color:var(--gold)]">
              <Bot size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="font-semibold text-sm text-white">VISTARX Assistant</div>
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
