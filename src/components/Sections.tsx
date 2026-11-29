"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FAQ } from "@/lib/faq";
import { haptic } from "@/lib/haptics";

/* ───────────────────────── Preguntas ───────────────────────── */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
      {FAQ.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button type="button" onClick={() => { haptic("selection"); setOpen(isOpen ? null : i); }} aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 rounded-xl py-6 text-left text-xl font-semibold">
                {f.q}
                <motion.span aria-hidden animate={{ rotate: isOpen ? 45 : 0 }}
                             className="grid size-9 shrink-0 place-items-center rounded-full surface text-2xl font-normal leading-none">+</motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                            className="overflow-hidden">
                  <p className="max-w-2xl pb-6 text-lg text-ink-2">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
