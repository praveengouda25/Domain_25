import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-[color:var(--border)] shadow-[0_4px_24px_-12px_rgba(26,26,26,0.18)]"
          : "bg-white/30 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div
        className={`container mx-auto px-4 sm:px-6 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "h-14 sm:h-16" : "h-16 sm:h-20"
        }`}
      >
        <a href="#top" className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
          <BrandLogo
            priority
            loading="eager"
            className={`transition-all duration-500 drop-shadow-[0_2px_8px_rgba(200,169,107,0.25)] ${
              scrolled ? "h-9 sm:h-11 max-w-[120px]" : "h-11 sm:h-14 max-w-[150px]"
            }`}
          />
          <div className="leading-tight hidden sm:block min-w-0">
            <div
              className={`font-semibold text-foreground tracking-wide transition-all truncate ${
                scrolled ? "text-sm" : "text-base"
              }`}
            >
              VISTARX SOLUTIONS
            </div>
            <div className="text-[10px] text-[color:var(--gold)] tracking-[0.28em] font-semibold uppercase">
              Voice of People
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/75 hover:text-[color:var(--gold)] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#join"
            className="inline-flex items-center px-5 py-2 rounded-full bg-foreground text-[color:var(--primary-foreground)] text-sm font-medium hover:bg-[color:var(--charcoal)] transition shadow-sm"
          >
            Get in touch
          </a>
        </nav>

        <button
          className="lg:hidden p-2 -mr-2 tap"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[color:var(--border)] bg-white/95 backdrop-blur-xl animate-fade-up">
          <div className="container mx-auto px-4 py-2 flex flex-col gap-0.5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium py-2.5 px-2 rounded-lg hover:bg-[color:var(--secondary)] transition"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#join"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-foreground text-[color:var(--primary-foreground)] text-sm font-medium"
            >
              Get in touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
