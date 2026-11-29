"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Aparece al entrar en pantalla, una vez. Con Reducir movimiento llega al estado final sin moverse. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 22, delay }}>
      {children}
    </motion.div>
  );
}
