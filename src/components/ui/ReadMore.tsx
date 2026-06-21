import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

type ReadMoreProps = {
  children: ReactNode;
  labelMore?: string;
  labelLess?: string;
  className?: string;
};

export function ReadMore({
  children,
  labelMore = "Read more",
  labelLess = "Show less",
  className = "",
}: ReadMoreProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`mt-3 ${className}`}>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-2 glass rounded-2xl p-4 sm:p-5 border border-[color:var(--border)]">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="tap mt-3 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[color:var(--gold)] hover:text-foreground transition-colors group"
        aria-expanded={open}
      >
        <span>{open ? labelLess : labelMore}</span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
    </div>
  );
}
