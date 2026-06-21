import { useState } from "react";
import { Send } from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Field } from "@/components/ui/Field";
import { ReadMore } from "@/components/ui/ReadMore";
import { FORMSUBMIT_URL } from "@/lib/site-config";

const AUDIENCES = [
  ["For Leaders & Candidates", "Personalized strategy, branding and campaign management."],
  ["For Businesses", "Growth consulting, marketing and digital transformation."],
  ["For Citizens & Volunteers", "Community-driven impact initiatives."],
];

export function JoinUs() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries()) as Record<string, string>;

    if (payload._gotcha) return;

    const name = (payload.name || "").trim();
    const email = (payload.email || "").trim();
    const phone = (payload.phone || "").trim();
    if (!name || !email || !phone) {
      setStatus("error");
      setErrorMsg("Please complete name, email and phone.");
      return;
    }
    if (name.length > 100 || email.length > 200 || (payload.message ?? "").length > 1500) {
      setStatus("error");
      setErrorMsg("Input too long.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Invalid email address.");
      return;
    }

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
      if (res.ok) {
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
    <Section id="join">
      <div className="container mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
        <div>
          <Eyebrow>Get Involved</Eyebrow>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground tracking-tight">
            Join our community.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Partner with VISTARX — whether you're a candidate, business leader, volunteer or
            citizen.
          </p>
          <div className="mt-4 space-y-2">
            {AUDIENCES.slice(0, 1).map(([t, d]) => (
              <div
                key={t}
                className="p-3 sm:p-4 rounded-2xl bg-white/60 backdrop-blur border border-[color:var(--border)]"
              >
                <div className="font-semibold text-foreground text-sm">{t}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{d}</div>
              </div>
            ))}
          </div>
          <ReadMore labelMore="See all ways to join" labelLess="Show less">
            <div className="space-y-2">
              {AUDIENCES.slice(1).map(([t, d]) => (
                <div
                  key={t}
                  className="p-3 rounded-xl bg-white/50 border border-[color:var(--border)]"
                >
                  <div className="font-semibold text-foreground text-sm">{t}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{d}</div>
                </div>
              ))}
              <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                Our community spans political leaders, enterprise partners, volunteers and citizens
                committed to India's development — united by a shared vision of informed governance
                and ethical engagement.
              </p>
            </div>
          </ReadMore>
        </div>

        <form
          onSubmit={onSubmit}
          className="bg-white/85 backdrop-blur rounded-2xl p-4 sm:p-6 border border-[color:var(--border)] shadow-[var(--shadow-luxury)]"
        >
          <h3 className="text-lg sm:text-xl font-semibold text-foreground">Connect with us</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            We respond within one business day.
          </p>
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
          <div className="mt-4 grid sm:grid-cols-2 gap-3">
            <Field label="Full Name" name="name" required maxLength={100} />
            <Field label="Phone Number" name="phone" type="tel" required maxLength={20} />
            <Field
              label="Email"
              name="email"
              type="email"
              required
              maxLength={200}
              className="sm:col-span-2"
            />
            <Field label="Location" name="location" maxLength={120} className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
              <textarea
                name="message"
                rows={3}
                maxLength={1500}
                className="w-full px-4 py-2.5 rounded-xl border border-[color:var(--input)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)] focus:border-transparent transition"
                placeholder="Tell us about your goals…"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="tap mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-foreground text-[color:var(--primary-foreground)] text-sm font-medium hover:bg-[color:var(--charcoal)] transition disabled:opacity-60 shadow-[var(--shadow-luxury)]"
          >
            {status === "submitting" ? (
              "Sending…"
            ) : (
              <>
                <Send size={16} /> Submit
              </>
            )}
          </button>
          {status === "success" && (
            <p className="mt-3 text-sm text-foreground/85 font-medium p-3 rounded-xl bg-[color:var(--ivory)] border border-[color:var(--gold)]/40">
              Thank you for connecting. Our team will contact you shortly.
            </p>
          )}
          {status === "error" && (
            <p className="mt-3 text-sm font-medium p-3 rounded-xl bg-[color:var(--secondary)] border border-[color:var(--border)] text-foreground/80">
              {errorMsg || "Something went wrong. Please try again."}
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
