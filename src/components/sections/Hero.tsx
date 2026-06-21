import { Users, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { AshokaChakra } from "@/components/ui/AshokaChakra";
import { Typewriter } from "@/components/ui/Typewriter";
import { HERO_IMAGE } from "@/lib/site-config";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden min-h-[min(92vh,820px)]">
      {/* Hero background image with luxury overlays */}
      <div className="absolute inset-0 -z-[1]" aria-hidden>
        <img
          src={HERO_IMAGE}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAF8]/97 via-[#FAFAF8]/88 to-[#FAFAF8]/72" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAF8] via-transparent to-[#FAFAF8]/40" />
        <div className="hero-tricolor-bar absolute bottom-0 left-0 right-0 h-1" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(200,169,107,0.12)_0%,transparent_55%)]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-12 grid lg:grid-cols-2 gap-6 lg:gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-[10px] sm:text-[11px] font-semibold text-foreground/80 uppercase tracking-[0.2em]">
            <Sparkles size={12} className="text-[color:var(--gold)]" /> Voice of People
          </span>
          <h1
            aria-label="VISTARX — Political Consulting and Strategic Marketing"
            className="mt-4 text-[1.85rem] leading-[1.12] sm:text-4xl lg:text-5xl xl:text-6xl font-semibold text-foreground tracking-tight min-h-[3.8em] sm:min-h-[2.4em]"
          >
            <span className="sr-only">
              VISTARX — Political Consulting and Strategic Marketing.{" "}
            </span>
            <Typewriter text="Strategy. Influence. Lasting Impact." />
          </h1>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Premium consulting for political leaders, enterprises and communities — rigorous
            research paired with elegant execution.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row flex-wrap gap-2.5 justify-center lg:justify-start">
            <a href="#join" className="tap btn-primary group">
              <Users size={17} /> Join the Community
              <ArrowRight
                size={16}
                className="opacity-70 group-hover:translate-x-0.5 transition-transform"
              />
            </a>
            <a href="#contact" className="tap btn-secondary">
              Speak to our team
            </a>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto lg:mx-0">
            {[
              ["10K+", "Community"],
              ["50+", "Campaigns"],
              ["12", "States"],
            ].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left p-2 rounded-xl glass">
                <div className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                  {n}
                </div>
                <div className="text-[9px] sm:text-[10px] text-muted-foreground uppercase tracking-[0.18em] mt-0.5">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:justify-end items-center relative w-full"
        >
          <div
            className="absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[400px] lg:h-[400px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(200,169,107,0.1) 0%, rgba(245,240,230,0.06) 40%, transparent 68%)",
            }}
          />
          <div className="relative w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] lg:w-[360px] lg:h-[360px]">
            <AshokaChakra />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
