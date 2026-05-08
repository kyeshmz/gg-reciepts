import { motion } from "motion/react";

export default function CaveatBlock({ text }: { text: string }) {
  return (
    <motion.aside
      role="note"
      aria-label="Caveat"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative mt-7 max-w-[880px] grid gap-[18px] py-[22px] px-[26px] border border-accent shadow-[inset_4px_0_0_var(--color-accent),0_1px_0_rgba(255,255,255,0.6)_inset] [grid-template-columns:56px_1fr] [background:repeating-linear-gradient(135deg,transparent_0,transparent_14px,rgba(176,74,47,0.05)_14px,rgba(176,74,47,0.05)_16px),var(--color-paper)]"
    >
      <span className="absolute -top-[9px] left-[18px] font-mono text-[10px] uppercase tracking-[0.22em] text-accent bg-paper px-2">
        fine print
      </span>
      <motion.span
        aria-hidden="true"
        initial={{ rotate: -8, scale: 0.85 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.25, type: "spring", stiffness: 220, damping: 18 }}
        className="font-display italic text-[56px] leading-[0.7] text-accent fraunces-wonk text-center pt-2"
        style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1' }}
      >
        ✱
      </motion.span>
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent mb-2">
          Caveat — read before adopting
        </div>
        <p className="font-display font-light text-[17px] leading-[1.55] text-ink m-0 max-w-[64ch] fraunces-soft-mid">
          {text}
        </p>
      </div>
    </motion.aside>
  );
}
