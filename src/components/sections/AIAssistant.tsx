import { useState } from "react";
import { Bot, X } from "lucide-react";
import { ReadMore } from "@/components/ui/ReadMore";
import { PHONE, PUBLIC_EMAIL } from "@/lib/site-config";

type Msg = { role: "user" | "bot"; text: string };

const QUICK = [
  {
    q: "What services do you offer?",
    a: "Political Campaign Management, Digital Marketing, Business Consulting, PR, Events and Community Development.",
  },
  {
    q: "How do I join the community?",
    a: "Scroll to Join Community and fill the form — our team responds within one business day.",
  },
  {
    q: "How can I contact VISTARX?",
    a: `Call ${PHONE} or email ${PUBLIC_EMAIL}. Office: Bommasandra, Bengaluru – 560105.`,
  },
  {
    q: "Do you work outside India?",
    a: "Our primary focus is India, but we collaborate on select international engagements.",
  },
];

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hello — I'm the VISTARX assistant. How can I help today?" },
  ]);

  function ask(q: string, a: string) {
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "bot", text: a }]);
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
        className="tap fixed bottom-4 right-4 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-foreground text-[color:var(--primary-foreground)] shadow-[var(--shadow-luxury)] flex items-center justify-center hover:scale-105 transition-transform border border-[color:var(--gold)]/40"
      >
        {open ? <X size={22} aria-hidden /> : <Bot size={24} strokeWidth={1.6} aria-hidden />}
      </button>
      {open && (
        <div className="fixed bottom-20 right-4 z-40 w-[min(340px,calc(100vw-2rem))] bg-white rounded-2xl shadow-[var(--shadow-luxury)] border border-[color:var(--border)] overflow-hidden animate-fade-up">
          <div className="px-4 py-3 flex items-center gap-3 border-b border-[color:var(--border)] bg-[color:var(--ivory)]">
            <div className="w-8 h-8 rounded-full border border-[color:var(--gold)]/50 flex items-center justify-center text-[color:var(--gold)]">
              <Bot size={16} strokeWidth={1.6} />
            </div>
            <div>
              <div className="font-semibold text-sm text-foreground">VISTARX Assistant</div>
              <div className="text-[10px] text-[color:var(--gold)] tracking-widest uppercase">
                Voice of People
              </div>
            </div>
          </div>
          <div className="p-3 max-h-[240px] overflow-y-auto space-y-2 bg-[color:var(--ivory)]">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`text-xs sm:text-sm px-3 py-2 rounded-2xl max-w-[88%] leading-relaxed ${
                  m.role === "bot"
                    ? "bg-white border border-[color:var(--border)] text-foreground"
                    : "bg-foreground text-[color:var(--primary-foreground)] ml-auto"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-[color:var(--border)] bg-white">
            <div className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] px-1 mb-1">
              Quick questions
            </div>
            {QUICK.slice(0, 2).map(({ q, a }) => (
              <button
                key={q}
                onClick={() => ask(q, a)}
                className="block w-full text-left text-xs px-3 py-2 rounded-xl bg-[color:var(--secondary)] hover:bg-foreground hover:text-[color:var(--primary-foreground)] transition mb-1"
              >
                {q}
              </button>
            ))}
            <ReadMore labelMore="More questions" labelLess="Fewer questions">
              <div className="space-y-1 pt-1">
                {QUICK.slice(2).map(({ q, a }) => (
                  <button
                    key={q}
                    onClick={() => ask(q, a)}
                    className="block w-full text-left text-xs px-3 py-2 rounded-xl bg-[color:var(--secondary)] hover:bg-foreground hover:text-[color:var(--primary-foreground)] transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </ReadMore>
          </div>
        </div>
      )}
    </>
  );
}
